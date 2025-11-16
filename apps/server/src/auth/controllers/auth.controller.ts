import { Controller, Get, Post, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../guards/jwt-auth.guard";
import { CurrentUser } from "../decorators/current-user.decorator";
import { UsersService } from "../../users/users.service";
import {
	ApiBearerAuth,
	ApiOkResponse,
	ApiOperation,
	ApiTags,
	ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { BootstrapResponseDto } from "../dto/bootstrap.response";
import { MeResponseDto } from "../dto/me.response";
import { ErrorResponseDto } from "../dto/error.response";
import type { ProfileStatus } from "@prisma/client";

@ApiTags("auth")
@Controller("auth")
export class AuthController {
	constructor(private users: UsersService) {}

	@UseGuards(JwtAuthGuard)
	@ApiBearerAuth("bearer")
	@ApiOperation({
		summary: "Bootstrap current user (idempotent)",
		description:
			"Upserts the application User by Supabase UID and ensures a draft ProfessionalProfile exists.",
	})
	@ApiOkResponse({ type: BootstrapResponseDto })
	@ApiUnauthorizedResponse({ type: ErrorResponseDto })
	@Post("bootstrap")
	async bootstrap(@CurrentUser() u: { supabaseUid: string; email?: string; name?: string }) {
		const user = await this.users.upsertFromSupabase({
			supabaseUid: u.supabaseUid,
			email: u.email ?? "unknown@example.com",
			name: u.name,
		});
		return { ok: true, userId: user.id };
	}

	@UseGuards(JwtAuthGuard)
	@ApiBearerAuth("bearer")
	@ApiOperation({
		summary: "Get current user, profile, and onboarding checklist",
	})
	@ApiOkResponse({
		type: MeResponseDto,
		description: "User info (if exists) and onboarding completion status",
	})
	@ApiUnauthorizedResponse({ type: ErrorResponseDto })
	@Get("me")
	async me(@CurrentUser() u: { supabaseUid: string }) {
		const me = await this.users.getMeBySupabaseUid(u.supabaseUid);
		if (!me) return { user: null, profile: null, checklist: null };

		const profile = me.professionalProfile;
		const hasProfile = Boolean(profile?.displayName && profile?.publicSlug);
		const hasPhoto = Boolean(profile?.photoUrl);
		const hasVideo = Boolean(profile?.introVideoUrl);
		const hasCuisine = (profile?.cuisines?.length ?? 0) > 0;
		const hasMenu = (profile?.menus?.length ?? 0) > 0;
		const hasAvailability = (profile?.availability?.length ?? 0) > 0;

		const percent = Math.round(
			((Number(hasProfile) +
				Number(hasPhoto) +
				Number(hasVideo) +
				Number(hasCuisine) +
				Number(hasMenu) +
				Number(hasAvailability)) /
				6) *
				100,
		);

		return {
			user: {
				id: me.id,
				email: me.email,
				name: me.name,
				role: me.role,
			},
			profile: {
				id: profile?.id ?? null,
				status: (profile?.status as ProfileStatus) ?? null,
				slug: profile?.publicSlug ?? null,
			},
			checklist: {
				photo: hasPhoto,
				video: hasVideo,
				cuisines: hasCuisine,
				menu: hasMenu,
				availability: hasAvailability,
				percent,
			},
		} satisfies MeResponseDto;
	}
}
