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
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";

@ApiTags("professionals")
@ApiBearerAuth("supabase-jwt")
@UseGuards(JwtAuthGuard)
@Controller()
export class ProfessionalsController {
	constructor(private svc: ProfessionalsService) {}

	@ApiOperation({ summary: "Get my professionals profile (private)" })
	@Get("professionals/profile")
	async getProfile(@CurrentUser() u: { supabaseUid: string }) {
		return this.svc.getProfile(u.supabaseUid);
	}

	@ApiOperation({ summary: "Update my professionals profile" })
	@Patch("professionals/profile")
	async updateProfile(@CurrentUser() u: { supabaseUid: string }, @Body() dto: UpdateProfileDto) {
		return this.svc.updateProfile(u.supabaseUid, dto);
	}

	@ApiOperation({ summary: "Reserve/update my public slug" })
	@Post("professionals/profile/slug")
	async reserveSlug(@CurrentUser() u: { supabaseUid: string }, @Body() dto: ReserveSlugDto) {
		return this.svc.reserveSlug(u.supabaseUid, dto.slug);
	}

	@ApiOperation({ summary: "Publish my profile (runs validation gate)" })
	@Post("professionals/profile/publish")
	async publish(@CurrentUser() u: { supabaseUid: string }) {
		return this.svc.publishProfile(u.supabaseUid);
	}

	@ApiOperation({ summary: "List master cuisines" })
	@Get("professionals/cuisines")
	async listCuisines() {
		return this.svc.listCuisines();
	}

	@ApiOperation({ summary: "Set my cuisines (overwrites all)" })
	@Post("professionals/cuisines")
	async setCuisines(@CurrentUser() u: { supabaseUid: string }, @Body() dto: SetCuisinesDto) {
		return this.svc.setCuisines(u.supabaseUid, dto.cuisineSlugs);
	}

	@ApiOperation({ summary: "List my menus" })
	@Get("professionals/menus")
	async listMenus(@CurrentUser() u: { supabaseUid: string }) {
		return this.svc.listMenus(u.supabaseUid);
	}

	@ApiOperation({ summary: "Create a menu" })
	@Post("professionals/menus")
	async createMenu(@CurrentUser() u: { supabaseUid: string }, @Body() dto: CreateMenuDto) {
		return this.svc.createMenu(u.supabaseUid, dto);
	}

	@ApiOperation({ summary: "Update a menu" })
	@Patch("professionals/menus/:id")
	async updateMenu(
		@CurrentUser() u: { supabaseUid: string },
		@Param("id") id: string,
		@Body() dto: UpdateMenuDto,
	) {
		return this.svc.updateMenu(u.supabaseUid, id, dto);
	}

	@ApiOperation({ summary: "Delete a menu" })
	@HttpCode(200)
	@Delete("professionals/menus/:id")
	async deleteMenu(@CurrentUser() u: { supabaseUid: string }, @Param("id") id: string) {
		return this.svc.deleteMenu(u.supabaseUid, id);
	}

	@ApiOperation({ summary: "Get my availability between dates (inclusive)" })
	@Get("professionals/availability")
	async getAvailability(
		@CurrentUser() u: { supabaseUid: string },
		@Query() q: GetAvailabilityQuery,
	) {
		return this.svc.getAvailability(u.supabaseUid, q.from, q.to);
	}

	@ApiOperation({ summary: "Upsert availability for a day" })
	@Post("professionals/availability")
	async upsertAvailability(
		@CurrentUser() u: { supabaseUid: string },
		@Body() dto: UpsertAvailabilityDto,
	) {
		return this.svc.upsertAvailability(u.supabaseUid, dto);
	}

	@ApiOperation({ summary: "Delete an availability row" })
	@HttpCode(200)
	@Delete("professionals/availability/:id")
	async deleteAvailability(@CurrentUser() u: { supabaseUid: string }, @Param("id") id: string) {
		return this.svc.deleteAvailability(u.supabaseUid, id);
	}
}
