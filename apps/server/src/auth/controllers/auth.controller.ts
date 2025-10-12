import { Controller, Get, Post, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../guards/jwt-auth.guard";
import { CurrentUser } from "../decorators/current-user.decorator";
import { UsersService } from "../../users/users.service";

@Controller("auth")
export class AuthController {
	constructor(private users: UsersService) {}

	@UseGuards(JwtAuthGuard)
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
	@Get("me")
	async me(@CurrentUser() u: { supabaseUid: string }) {
		const me = await this.users.getMeBySupabaseUid(u.supabaseUid);
		if (!me) return { user: null, checklist: null };

		const profile = me.professionalProfile;
		const hasPhoto = Boolean(profile?.photoUrl);
		const hasVideo = Boolean(profile?.introVideoUrl);
		const hasCuisine = (profile?.cuisines?.length ?? 0) > 0;
		const hasMenu = (profile?.menus?.length ?? 0) > 0;
		const hasAvailability = (profile?.availability?.length ?? 0) > 0;

		const checklist = {
			photo: hasPhoto,
			video: hasVideo,
			cuisines: hasCuisine,
			menu: hasMenu,
			availability: hasAvailability,
			percent: Math.round(
				((Number(hasPhoto) +
					Number(hasVideo) +
					Number(hasCuisine) +
					Number(hasMenu) +
					Number(hasAvailability)) /
					5) *
					100,
			),
		};

		return {
			user: {
				id: me.id,
				email: me.email,
				name: me.name,
				role: me.role,
			},
			profile: {
				id: profile?.id,
				status: profile?.status,
				slug: profile?.publicSlug,
			},
			checklist,
		};
	}
}
