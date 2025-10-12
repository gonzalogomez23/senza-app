import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { $Enums } from "../../prisma/generated/prisma";

@Injectable()
export class UsersService {
	constructor(private prisma: PrismaService) {}

	async upsertFromSupabase(payload: {
		supabaseUid: string;
		email: string;
		name?: string | null;
		defaultRole?: $Enums.Role;
	}) {
		const { supabaseUid, email, name, defaultRole = $Enums.Role.PROFESSIONAL } = payload;

		const user = await this.prisma.user.upsert({
			where: { supabaseUid },
			update: { email, name: name ?? undefined },
			create: { supabaseUid, email, name: name ?? undefined, role: defaultRole },
		});

		await this.prisma.professionalProfile.upsert({
			where: { userId: user.id },
			update: {},
			create: { userId: user.id, status: $Enums.ProfileStatus.DRAFT },
		});

		return user;
	}

	async getMeBySupabaseUid(supabaseUid: string) {
		return this.prisma.user.findUnique({
			where: { supabaseUid },
			include: {
				professionalProfile: {
					include: {
						cuisines: { include: { cuisine: true } },
						menus: true,
						availability: true,
					},
				},
			},
		});
	}
}
