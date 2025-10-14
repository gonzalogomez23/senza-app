import { ApiProperty } from "@nestjs/swagger";
import { CuisineDto, ProfessionalProfileResponseDto } from "./profile.response";

export class ListCuisinesResponseDto extends Array<CuisineDto> {
	@ApiProperty({ type: [CuisineDto], isArray: true })
	declare items: CuisineDto[];
}

export class SetCuisinesResponseDto extends ProfessionalProfileResponseDto {}
