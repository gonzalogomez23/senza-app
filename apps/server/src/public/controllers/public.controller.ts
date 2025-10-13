import { Controller, Get, Param } from "@nestjs/common";
import { PublicService } from "../services/public.service";
import { ApiOperation, ApiTags } from "@nestjs/swagger";

@ApiTags("public")
@Controller("profiles")
export class PublicController {
	constructor(private svc: PublicService) {}

	@ApiOperation({ summary: "Get public chef profile by slug" })
	@Get(":slug")
	async getBySlug(@Param("slug") slug: string) {
		return this.svc.getProfileBySlug(slug);
	}
}
