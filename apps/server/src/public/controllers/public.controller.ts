import { Controller, Get, Param } from "@nestjs/common";
import { PublicService } from "../services/public.service";
import {
	ApiOperation,
	ApiTags,
	ApiOkResponse,
	ApiNotFoundResponse,
	ApiParam,
} from "@nestjs/swagger";
import { PublicProfileResponseDto } from "../dto/public.response";
import { ErrorResponseDto } from "../../auth/dto/error.response";

@ApiTags("public")
@Controller("profiles")
export class PublicController {
	constructor(private svc: PublicService) {}

	@ApiOperation({
		summary: "Get public chef profile by slug",
		description:
			"Retrieve a verified chef's public profile information including bio, cuisines, menus, and availability. Only verified profiles are accessible.",
	})
	@ApiParam({
		name: "slug",
		description: "The chef's unique public slug identifier",
		example: "chef-mario-rossi",
	})
	@ApiOkResponse({
		type: PublicProfileResponseDto,
		description: "Chef profile retrieved successfully",
	})
	@ApiNotFoundResponse({
		type: ErrorResponseDto,
		description: "Profile not found or not verified",
	})
	@Get(":slug")
	async getBySlug(@Param("slug") slug: string) {
		return this.svc.getProfileBySlug(slug);
	}
}
