import {
	type CanActivate,
	type ExecutionContext,
	Injectable,
	ForbiddenException,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import type { Role } from "@prisma/client";
import { ROLES_KEY } from "../decorators/roles.decorator";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class RolesGuard implements CanActivate {
	constructor(
		private reflector: Reflector,
		private prisma: PrismaService,
	) {}

	async canActivate(ctx: ExecutionContext): Promise<boolean> {
		const required = this.reflector.getAllAndOverride<("ADMIN" | "CLIENT" | "PROFESSIONAL")[]>(
			ROLES_KEY,
			[ctx.getHandler(), ctx.getClass()],
		);
		if (!required || required.length === 0) return true;

		const req = ctx.switchToHttp().getRequest();
		const supabaseUid = req.user?.supabaseUid;
		if (!supabaseUid) throw new ForbiddenException("No user in context");

		const user = await this.prisma.user.findUnique({ where: { supabaseUid } });
		if (!user) throw new ForbiddenException("User not found");

		if (!required.includes(user.role as Role)) throw new ForbiddenException("Insufficient role");
		return true;
	}
}
