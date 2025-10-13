import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class PublicService {
	constructor(private prisma: PrismaService) {}

	async getProfileBySlug(slug: string) {
		const profile = await this.prisma.professionalProfile.findUnique({
			where: { publicSlug: slug },
			include: {
				user: true,
				cuisines: { include: { cuisine: true } },
				menus: { where: { isActive: true }, orderBy: { createdAt: "asc" } },
				availability: { orderBy: { date: "asc" } },
			},
		});
		if (!profile || (profile.status !== "PUBLISHED" && profile.status !== "VERIFIED")) {
			throw new NotFoundException("Profile not found");
		}

		return {
			slug: profile.publicSlug!,
			displayName: profile.displayName ?? profile.user.name ?? "Chef",
			bio: profile.bio ?? "",
			photoUrl: profile.photoUrl,
			introVideoUrl: profile.introVideoUrl,
			videoThumbUrl: profile.videoThumbUrl,
			cuisines: profile.cuisines.map((c) => ({ slug: c.cuisine.slug, label: c.cuisine.label })),
			menus: profile.menus.map((m) => ({
				title: m.title,
				description: m.description,
				priceCents: m.priceCents,
				imageUrl: m.imageUrl ?? null,
			})),
			availability: profile.availability
				.filter((a) => a.isAvailable)
				.map((a) => a.date.toISOString().slice(0, 10)),
			status: profile.status,
		};
	}
}
