import { ApiProperty } from "@nestjs/swagger";

export class ChecklistDto {
	@ApiProperty() photo!: boolean;
	@ApiProperty() video!: boolean;
	@ApiProperty() cuisines!: boolean;
	@ApiProperty() menu!: boolean;
	@ApiProperty() availability!: boolean;
	@ApiProperty({ description: "Completion percent (0-100)", example: 60 })
	percent!: number;
}
