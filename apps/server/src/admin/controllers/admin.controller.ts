import { Controller, Get, Param, Post, UseGuards } from "@nestjs/common";
import { ProfessionalsService } from "../../professionals/services/professionals.service";
import { JwtAuthGuard } from "../../auth/guards/jwt-auth.guard";
import { Roles } from "../../auth/decorators/roles.decorator";
import { CurrentUser } from "../../auth/decorators/current-user.decorator";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";

@ApiTags("admin")
@ApiBearerAuth("supabase-jwt")
@UseGuards(JwtAuthGuard)
@Controller("admin")
export class AdminController {
	constructor(private professionals: ProfessionalsService) {}

	@ApiOperation({ summary: "List PUBLISHED profiles pending verification" })
	@Roles("ADMIN")
	@Get("professionals/pending")
	async pending() {
		return this.professionals.listPending();
	}

	@ApiOperation({ summary: "Verify a chef profile" })
	@Roles("ADMIN")
	@Post("professionals/:id/verify")
	async verify(@CurrentUser() u: { supabaseUid: string }, @Param("id") id: string) {
		return this.professionals.verifyProfile(u.supabaseUid, id);
	}

	@ApiOperation({ summary: "Revert verification (back to PUBLISHED)" })
	@Roles("ADMIN")
	@Post("professionals/:id/unverify")
	async unverify(@CurrentUser() u: { supabaseUid: string }, @Param("id") id: string) {
		return this.professionals.unverifyProfile(u.supabaseUid, id);
	}
}
