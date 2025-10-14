import { ApiProperty } from "@nestjs/swagger";
import { MenuDto } from "./profile.response";

export class ListMenusResponseDto extends Array<MenuDto> {
	@ApiProperty({ type: [MenuDto], isArray: true })
	declare items: MenuDto[];
}

export class CreateMenuResponseDto extends MenuDto {}

export class UpdateMenuResponseDto extends MenuDto {}

export class DeleteMenuResponseDto {
	@ApiProperty() ok!: boolean;
}
