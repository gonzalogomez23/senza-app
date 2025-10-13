import { Controller, Get, Param, Post, UseGuards } from "@nestjs/common";
import { ProfessionalsService } from "../../professionals/services/professionals.service";
import { JwtAuthGuard } from "../../auth/guards/jwt-auth.guard";
import { Roles } from "../../auth/decorators/roles.decorator";
import { CurrentUser } from "../../auth/decorators/current-user.decorator";
import {
	ApiBearerAuth,
	ApiOperation,
	ApiTags,
	ApiOkResponse,
	ApiUnauthorizedResponse,
	ApiForbiddenResponse,
	ApiParam,
} from "@nestjs/swagger";
import {
	ListPendingResponseDto,
	VerifyProfileResponseDto,
	UnverifyProfileResponseDto,
} from "../dto/admin.response";
import { ErrorResponseDto } from "../../auth/dto/error.response";

@ApiTags("admin")
@ApiBearerAuth("bearer")
@UseGuards(JwtAuthGuard)
@Controller("admin")
export class AdminController {
	constructor(private professionals: ProfessionalsService) {}

	@ApiOperation({
		summary: "List PUBLISHED profiles pending verification",
		description:
			"Retrieve all professional profiles that have been published by chefs and are awaiting admin verification. Only accessible by admin users.",
	})
	@ApiOkResponse({
		type: ListPendingResponseDto,
		description: "List of pending profiles retrieved successfully",
	})
	@ApiUnauthorizedResponse({
		type: ErrorResponseDto,
		description: "Authentication required",
	})
	@ApiForbiddenResponse({
		type: ErrorResponseDto,
		description: "Admin role required",
	})
	@Roles("ADMIN")
	@Get("professionals/pending")
	async pending() {
		return this.professionals.listPending();
	}

	@ApiOperation({
		summary: "Verify a chef profile",
		description:
			"Mark a published chef profile as verified, making it publicly accessible. Only admin users can perform this action.",
	})
	@ApiParam({
		name: "id",
		description: "The professional profile ID to verify",
		example: "clp123abc456def",
	})
	@ApiOkResponse({
		type: VerifyProfileResponseDto,
		description: "Profile verified successfully",
	})
	@ApiUnauthorizedResponse({
		type: ErrorResponseDto,
		description: "Authentication required",
	})
	@ApiForbiddenResponse({
		type: ErrorResponseDto,
		description: "Admin role required",
	})
	@Roles("ADMIN")
	@Post("professionals/:id/verify")
	async verify(@CurrentUser() u: { supabaseUid: string }, @Param("id") id: string) {
		return this.professionals.verifyProfile(u.supabaseUid, id);
	}

	@ApiOperation({
		summary: "Revert verification (back to PUBLISHED)",
		description:
			"Remove verification status from a chef profile, changing it back to published status. The profile will no longer be publicly accessible. Only admin users can perform this action.",
	})
	@ApiParam({
		name: "id",
		description: "The professional profile ID to unverify",
		example: "clp123abc456def",
	})
	@ApiOkResponse({
		type: UnverifyProfileResponseDto,
		description: "Profile unverified successfully",
	})
	@ApiUnauthorizedResponse({
		type: ErrorResponseDto,
		description: "Authentication required",
	})
	@ApiForbiddenResponse({
		type: ErrorResponseDto,
		description: "Admin role required",
	})
	@Roles("ADMIN")
	@Post("professionals/:id/unverify")
	async unverify(@CurrentUser() u: { supabaseUid: string }, @Param("id") id: string) {
		return this.professionals.unverifyProfile(u.supabaseUid, id);
	}
}
