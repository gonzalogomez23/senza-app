import {
	BadRequestException,
	ForbiddenException,
	Injectable,
	NotFoundException,
} from "@nestjs/common";
import type { ProfileStatus } from "@prisma/client";
import slugify from "slugify";
import { PrismaService } from "../../prisma/prisma.service";
import { UrlSignerService } from "./url-signer.service";

function asKebab(input: string) {
	return slugify(input, { lower: true, strict: true, trim: true });
}

@Injectable()
export class ProfessionalsService {
	constructor(
		private prisma: PrismaService,
		private urlSigner: UrlSignerService,
	) {}

	async requireProfessionalsProfile(supabaseUid: string) {
		const user = await this.prisma.user.findUnique({
			where: { supabaseUid },
			include: { professionalProfile: true },
		});
		if (!user) throw new NotFoundException("User not found");
		if (!user.professionalProfile) {
			const created = await this.prisma.professionalProfile.create({
				data: { userId: user.id },
			});
			return { user, profile: created };
		}
		return { user, profile: user.professionalProfile };
	}

	async getProfile(supabaseUid: string) {
		const { user } = await this.requireProfessionalsProfile(supabaseUid);
		const profile = await this.prisma.professionalProfile.findUnique({
			where: { userId: user.id },
			include: {
				cuisines: { include: { cuisine: true } },
				menus: true,
				availability: true,
			},
		});

		const signedPhotoUrl = await this.urlSigner.sign(profile?.photoUrl ?? "");
		const signedIntroVideoUrl = await this.urlSigner.sign(profile?.introVideoUrl ?? "");
		const signedVideoThumbUrl = await this.urlSigner.sign(profile?.videoThumbUrl ?? "");

		return {
			...profile,
			photoUrl: signedPhotoUrl,
			introVideoUrl: signedIntroVideoUrl,
			videoThumbUrl: signedVideoThumbUrl,
		};
	}

	async updateProfile(
		supabaseUid: string,
		dto: Partial<{
			displayName: string;
			bio: string;
			photoUrl: string;
			introVideoUrl: string;
			videoThumbUrl: string;
			minPriceCents?: number;
			maxPriceCents?: number;
		}>,
	) {
		const { user } = await this.requireProfessionalsProfile(supabaseUid);

		if (dto.minPriceCents && dto.maxPriceCents && dto.minPriceCents > dto.maxPriceCents) {
			throw new BadRequestException("minPriceCents cannot exceed maxPriceCents");
		}

		return this.prisma.professionalProfile.update({
			where: { userId: user.id },
			data: { ...dto },
		});
	}

	async reserveSlug(supabaseUid: string, slug: string) {
		const normalized = asKebab(slug);
		if (normalized.length < 3) throw new BadRequestException("slug too short");

		const { user } = await this.requireProfessionalsProfile(supabaseUid);
		return this.prisma.professionalProfile.update({
			where: { userId: user.id },
			data: { publicSlug: normalized },
		});
	}

	async listCuisines() {
		return this.prisma.cuisine.findMany({ orderBy: { label: "asc" } });
	}

	async setCuisines(supabaseUid: string, slugs: string[]) {
		const { user, profile } = await this.requireProfessionalsProfile(supabaseUid);
		const cuisines = await this.prisma.cuisine.findMany({ where: { slug: { in: slugs } } });
		if (cuisines.length !== slugs.length) {
			throw new BadRequestException("Some cuisines not found");
		}

		await this.prisma.professionalCuisine.deleteMany({
			where: { professionalProfileId: profile.id },
		});
		await this.prisma.professionalCuisine.createMany({
			data: cuisines.map((c) => ({ professionalProfileId: profile.id, cuisineId: c.id })),
			skipDuplicates: true,
		});
		return this.getProfile(supabaseUid);
	}

	private async resolvePriceBounds(profileId: string) {
		const p = await this.prisma.professionalProfile.findUnique({ where: { id: profileId } });
		const envMin = parseInt(process.env.MIN_PRICE_CENTS ?? "0", 10);
		const envMax = parseInt(process.env.MAX_PRICE_CENTS ?? "99999999", 10);
		const min = p?.minPriceCents ?? envMin;
		const max = p?.maxPriceCents ?? envMax;
		return { min, max };
	}

	private ensurePriceWithin(price: number, min: number, max: number) {
		if (price < min || price > max) {
			throw new BadRequestException(`priceCents must be between ${min} and ${max}`);
		}
	}

	async listMenus(supabaseUid: string) {
		const { profile } = await this.requireProfessionalsProfile(supabaseUid);
		const menus = await this.prisma.menu.findMany({
			where: { professionalProfileId: profile.id },
			orderBy: { createdAt: "desc" },
		});

		return await Promise.all(
			menus.map(async (menu) => {
				const signedUrl = await this.urlSigner.sign(menu.imageUrl ?? "");
				return { ...menu, imageUrl: signedUrl };
			}),
		);
	}

	async createMenu(
		supabaseUid: string,
		dto: { title: string; description: string; priceCents: number; imageUrl?: string },
	) {
		const { profile } = await this.requireProfessionalsProfile(supabaseUid);
		const { min, max } = await this.resolvePriceBounds(profile.id);
		this.ensurePriceWithin(dto.priceCents, min, max);

		return this.prisma.menu.create({
			data: { ...dto, professionalProfileId: profile.id },
		});
	}

	async updateMenu(
		supabaseUid: string,
		id: string,
		dto: Partial<{
			title: string;
			description: string;
			priceCents: number;
			imageUrl?: string;
			isActive?: boolean;
		}>,
	) {
		const { profile } = await this.requireProfessionalsProfile(supabaseUid);
		if (dto.priceCents != null) {
			const { min, max } = await this.resolvePriceBounds(profile.id);
			this.ensurePriceWithin(dto.priceCents, min, max);
		}
		const existing = await this.prisma.menu.findUnique({ where: { id } });
		if (!existing || existing.professionalProfileId !== profile.id)
			throw new NotFoundException("Menu not found");

		return this.prisma.menu.update({ where: { id }, data: dto });
	}

	async deleteMenu(supabaseUid: string, id: string) {
		const { profile } = await this.requireProfessionalsProfile(supabaseUid);
		const existing = await this.prisma.menu.findUnique({ where: { id } });
		if (!existing || existing.professionalProfileId !== profile.id)
			throw new NotFoundException("Menu not found");
		await this.prisma.menu.delete({ where: { id } });
		return { ok: true };
	}

	private startOfDayUTC(dateStr: string) {
		const d = new Date(dateStr + "T00:00:00.000Z");
		if (Number.isNaN(d.getTime())) throw new BadRequestException("Invalid date");
		return d;
	}

	async getAvailability(supabaseUid: string, fromISO: string, toISO: string) {
		const { profile } = await this.requireProfessionalsProfile(supabaseUid);
		const from = this.startOfDayUTC(fromISO);
		const to = this.startOfDayUTC(toISO);
		if (from > to) throw new BadRequestException("from must be <= to");

		return this.prisma.availability.findMany({
			where: { professionalProfileId: profile.id, date: { gte: from, lte: to } },
			orderBy: { date: "asc" },
		});
	}

	async upsertAvailability(
		supabaseUid: string,
		dto: { date: string; isAvailable: boolean; notes?: string },
	) {
		const { profile } = await this.requireProfessionalsProfile(supabaseUid);
		const day = this.startOfDayUTC(dto.date);

		const existing = await this.prisma.availability.findUnique({
			where: { professionalProfileId_date: { professionalProfileId: profile.id, date: day } },
		});

		if (existing) {
			return this.prisma.availability.update({
				where: { id: existing.id },
				data: { isAvailable: dto.isAvailable, notes: dto.notes ?? null },
			});
		}
		return this.prisma.availability.create({
			data: {
				professionalProfileId: profile.id,
				date: day,
				isAvailable: dto.isAvailable,
				notes: dto.notes ?? null,
			},
		});
	}

	async deleteAvailability(supabaseUid: string, id: string) {
		const { profile } = await this.requireProfessionalsProfile(supabaseUid);
		const existing = await this.prisma.availability.findUnique({ where: { id } });
		if (!existing || existing.professionalProfileId !== profile.id)
			throw new NotFoundException("Availability not found");
		await this.prisma.availability.delete({ where: { id } });
		return { ok: true };
	}

	async publishProfile(supabaseUid: string) {
		const { profile } = await this.requireProfessionalsProfile(supabaseUid);

		const full = await this.prisma.professionalProfile.findUnique({
			where: { id: profile.id },
			include: { cuisines: true, menus: true },
		});

		const errors: Record<string, string> = {};
		if (!full?.photoUrl) errors.photoUrl = "Photo is required";
		if (!full?.introVideoUrl) errors.introVideoUrl = "Intro video is required";
		if (!full?.publicSlug) errors.publicSlug = "Public slug is required";
		if ((full?.cuisines?.length ?? 0) < 1) errors.cuisines = "Select at least one cuisine";

		const activeMenus = (full?.menus ?? []).filter((m) => m.isActive);
		if (activeMenus.length < 1) errors.menus = "Create at least one active menu";

		const { min, max } = await this.resolvePriceBounds(profile.id);
		const invalid = activeMenus.find((m) => m.priceCents < min || m.priceCents > max);
		if (invalid) errors.menuPrice = `Menu ${invalid.title} price must be within ${min}-${max}`;

		if (Object.keys(errors).length) {
			throw new BadRequestException({ message: "Publish validation failed", errors });
		}

		const nextStatus: ProfileStatus = "PUBLISHED";
		await this.prisma.professionalProfile.update({
			where: { id: profile.id },
			data: { status: nextStatus },
		});
		return { ok: true, status: nextStatus };
	}

	async verifyProfile(adminSupabaseUid: string, professionalProfileId: string) {
		const admin = await this.prisma.user.findUnique({ where: { supabaseUid: adminSupabaseUid } });
		if (!admin || admin.role !== "ADMIN") throw new ForbiddenException("Admin only");

		await this.prisma.professionalProfile.update({
			where: { id: professionalProfileId },
			data: { status: "VERIFIED", verifiedAt: new Date(), verifiedById: admin.id },
		});
		return { ok: true, status: "VERIFIED" };
	}

	async unverifyProfile(adminSupabaseUid: string, professionalProfileId: string) {
		const admin = await this.prisma.user.findUnique({ where: { supabaseUid: adminSupabaseUid } });
		if (!admin || admin.role !== "ADMIN") throw new ForbiddenException("Admin only");

		await this.prisma.professionalProfile.update({
			where: { id: professionalProfileId },
			data: { status: "PUBLISHED", verifiedAt: null, verifiedById: null },
		});
		return { ok: true, status: "PUBLISHED" };
	}

	async listPending() {
		return this.prisma.professionalProfile.findMany({
			where: { status: "PUBLISHED" },
			select: {
				id: true,
				publicSlug: true,
				displayName: true,
				photoUrl: true,
				createdAt: true,
				user: { select: { email: true, name: true } },
			},
			orderBy: { createdAt: "asc" },
		});
	}
}
