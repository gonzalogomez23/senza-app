import {
	Body,
	Controller,
	Delete,
	Get,
	HttpCode,
	Param,
	Patch,
	Post,
	Query,
	UseGuards,
} from "@nestjs/common";
import { ProfessionalsService } from "../services/professionals.service";
import { JwtAuthGuard } from "../../auth/guards/jwt-auth.guard";
import { CurrentUser } from "../../auth/decorators/current-user.decorator";
import { UpdateProfileDto } from "../dto/profile.dto";
import { ReserveSlugDto } from "../dto/slug.dto";
import { SetCuisinesDto } from "../dto/cuisines.dto";
import { CreateMenuDto, UpdateMenuDto } from "../dto/menu.dto";
import { UpsertAvailabilityDto, GetAvailabilityQuery } from "../dto/availability.dto";
import {
	ApiBearerAuth,
	ApiOkResponse,
	ApiOperation,
	ApiTags,
	ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { ErrorResponseDto } from "../../auth/dto/error.response";
import {
	ProfessionalProfileResponseDto,
	UpdateProfileResponseDto,
	ReserveSlugResponseDto,
	PublishProfileResponseDto,
} from "../dto/profile.response";
import { ListCuisinesResponseDto, SetCuisinesResponseDto } from "../dto/cuisines.response";
import {
	ListMenusResponseDto,
	CreateMenuResponseDto,
	UpdateMenuResponseDto,
	DeleteMenuResponseDto,
} from "../dto/menus.response";
import {
	GetAvailabilityResponseDto,
	UpsertAvailabilityResponseDto,
	DeleteAvailabilityResponseDto,
} from "../dto/availability.response";

@ApiTags("professionals")
@ApiBearerAuth("bearer")
@UseGuards(JwtAuthGuard)
@Controller()
export class ProfessionalsController {
	constructor(private svc: ProfessionalsService) {}

	@ApiOperation({ summary: "Get my professionals profile (private)" })
	@ApiOkResponse({ type: ProfessionalProfileResponseDto, description: "Professional profile data" })
	@ApiUnauthorizedResponse({ type: ErrorResponseDto })
	@Get("professionals/profile")
	async getProfile(@CurrentUser() u: { supabaseUid: string }) {
		return this.svc.getProfile(u.supabaseUid);
	}

	@ApiOperation({ summary: "Update my professionals profile" })
	@ApiOkResponse({
		type: UpdateProfileResponseDto,
		description: "Updated professional profile data",
	})
	@ApiUnauthorizedResponse({ type: ErrorResponseDto })
	@Patch("professionals/profile")
	async updateProfile(@CurrentUser() u: { supabaseUid: string }, @Body() dto: UpdateProfileDto) {
		return this.svc.updateProfile(u.supabaseUid, dto);
	}

	@ApiOperation({ summary: "Reserve/update my public slug" })
	@ApiOkResponse({ type: ReserveSlugResponseDto, description: "Slug reservation result" })
	@ApiUnauthorizedResponse({ type: ErrorResponseDto })
	@Post("professionals/profile/slug")
	async reserveSlug(@CurrentUser() u: { supabaseUid: string }, @Body() dto: ReserveSlugDto) {
		return this.svc.reserveSlug(u.supabaseUid, dto.slug);
	}

	@ApiOperation({ summary: "Publish my profile (runs validation gate)" })
	@ApiOkResponse({ type: PublishProfileResponseDto, description: "Profile publish result" })
	@ApiUnauthorizedResponse({ type: ErrorResponseDto })
	@Post("professionals/profile/publish")
	async publish(@CurrentUser() u: { supabaseUid: string }) {
		return this.svc.publishProfile(u.supabaseUid);
	}

	@ApiOperation({ summary: "List master cuisines" })
	@ApiOkResponse({ type: ListCuisinesResponseDto, description: "List of available cuisines" })
	@ApiUnauthorizedResponse({ type: ErrorResponseDto })
	@Get("professionals/cuisines")
	async listCuisines() {
		return this.svc.listCuisines();
	}

	@ApiOperation({ summary: "Set my cuisines (overwrites all)" })
	@ApiOkResponse({ type: SetCuisinesResponseDto, description: "Updated cuisines result" })
	@ApiUnauthorizedResponse({ type: ErrorResponseDto })
	@Post("professionals/cuisines")
	async setCuisines(@CurrentUser() u: { supabaseUid: string }, @Body() dto: SetCuisinesDto) {
		return this.svc.setCuisines(u.supabaseUid, dto.cuisineSlugs);
	}

	@ApiOperation({ summary: "List my menus" })
	@ApiOkResponse({ type: ListMenusResponseDto, description: "List of user's menus" })
	@ApiUnauthorizedResponse({ type: ErrorResponseDto })
	@Get("professionals/menus")
	async listMenus(@CurrentUser() u: { supabaseUid: string }) {
		return this.svc.listMenus(u.supabaseUid);
	}

	@ApiOperation({ summary: "Create a menu" })
	@ApiOkResponse({ type: CreateMenuResponseDto, description: "Created menu data" })
	@ApiUnauthorizedResponse({ type: ErrorResponseDto })
	@Post("professionals/menus")
	async createMenu(@CurrentUser() u: { supabaseUid: string }, @Body() dto: CreateMenuDto) {
		return this.svc.createMenu(u.supabaseUid, dto);
	}

	@ApiOperation({ summary: "Update a menu" })
	@ApiOkResponse({ type: UpdateMenuResponseDto, description: "Updated menu data" })
	@ApiUnauthorizedResponse({ type: ErrorResponseDto })
	@Patch("professionals/menus/:id")
	async updateMenu(
		@CurrentUser() u: { supabaseUid: string },
		@Param("id") id: string,
		@Body() dto: UpdateMenuDto,
	) {
		return this.svc.updateMenu(u.supabaseUid, id, dto);
	}

	@ApiOperation({ summary: "Delete a menu" })
	@ApiOkResponse({ type: DeleteMenuResponseDto, description: "Menu deletion result" })
	@ApiUnauthorizedResponse({ type: ErrorResponseDto })
	@HttpCode(200)
	@Delete("professionals/menus/:id")
	async deleteMenu(@CurrentUser() u: { supabaseUid: string }, @Param("id") id: string) {
		return this.svc.deleteMenu(u.supabaseUid, id);
	}

	@ApiOperation({ summary: "Get my availability between dates (inclusive)" })
	@ApiOkResponse({
		type: GetAvailabilityResponseDto,
		description: "Availability data for date range",
	})
	@ApiUnauthorizedResponse({ type: ErrorResponseDto })
	@Get("professionals/availability")
	async getAvailability(
		@CurrentUser() u: { supabaseUid: string },
		@Query() q: GetAvailabilityQuery,
	) {
		return this.svc.getAvailability(u.supabaseUid, q.from, q.to);
	}

	@ApiOperation({ summary: "Upsert availability for a day" })
	@ApiOkResponse({ type: UpsertAvailabilityResponseDto, description: "Upserted availability data" })
	@ApiUnauthorizedResponse({ type: ErrorResponseDto })
	@Post("professionals/availability")
	async upsertAvailability(
		@CurrentUser() u: { supabaseUid: string },
		@Body() dto: UpsertAvailabilityDto,
	) {
		return this.svc.upsertAvailability(u.supabaseUid, dto);
	}

	@ApiOperation({ summary: "Delete an availability row" })
	@ApiOkResponse({
		type: DeleteAvailabilityResponseDto,
		description: "Availability deletion result",
	})
	@ApiUnauthorizedResponse({ type: ErrorResponseDto })
	@HttpCode(200)
	@Delete("professionals/availability/:id")
	async deleteAvailability(@CurrentUser() u: { supabaseUid: string }, @Param("id") id: string) {
		return this.svc.deleteAvailability(u.supabaseUid, id);
	}
}
