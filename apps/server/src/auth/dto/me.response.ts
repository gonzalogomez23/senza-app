import { ApiPropertyOptional } from "@nestjs/swagger";
import { UserDto } from "./user.dto";
import { ProfileDto } from "./profile.dto";
import { ChecklistDto } from "./checklist.dto";

export class MeResponseDto {
	@ApiPropertyOptional({ type: UserDto, nullable: true })
	user!: UserDto | null;

	@ApiPropertyOptional({ type: ProfileDto, nullable: true })
	profile!: ProfileDto | null;

	@ApiPropertyOptional({ type: ChecklistDto, nullable: true })
	checklist!: ChecklistDto | null;
}
