import { Injectable, Logger } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { $Enums } from "@prisma/client";

@Injectable()
export class UsersService {
	private readonly logger = new Logger(UsersService.name);

	constructor(private prisma: PrismaService) {}

	async upsertFromSupabase(payload: {
		supabaseUid: string;
		email: string;
		name?: string | null;
		defaultRole?: $Enums.Role;
	}) {
		const { supabaseUid, email, name, defaultRole = $Enums.Role.PROFESSIONAL } = payload;

		try {
			// Primero intentar encontrar por supabaseUid
			let user = await this.prisma.user.findUnique({
				where: { supabaseUid },
			});

			if (user) {
				// Si existe, actualizar
				user = await this.prisma.user.update({
					where: { supabaseUid },
					data: { email, name: name ?? undefined },
				});
			} else {
				// Si no existe, buscar por email
				const existingUser = await this.prisma.user.findUnique({
					where: { email },
				});

				if (existingUser) {
					// Si existe por email pero con diferente supabaseUid, actualizar el supabaseUid
					user = await this.prisma.user.update({
						where: { email },
						data: { supabaseUid, name: name ?? undefined },
					});
				} else {
					// Si no existe, crear nuevo
					user = await this.prisma.user.create({
						data: { supabaseUid, email, name: name ?? undefined, role: defaultRole },
					});
				}
			}

			await this.prisma.professionalProfile.upsert({
				where: { userId: user.id },
				update: {},
				create: { userId: user.id, status: $Enums.ProfileStatus.DRAFT },
			});

			return user;
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : String(error);
			const errorStack = error instanceof Error ? error.stack : undefined;
			this.logger.error(`Error in upsertFromSupabase: ${errorMessage}`, errorStack);
			throw error;
		}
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
