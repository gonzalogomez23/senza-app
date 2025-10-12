import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsBoolean, IsDateString, IsOptional, IsString } from "class-validator";

export class UpsertAvailabilityDto {
	@ApiProperty({ example: "2025-10-25" })
	@IsDateString()
	date!: string;

	@ApiProperty({ example: true })
	@IsBoolean()
	isAvailable!: boolean;

	@ApiPropertyOptional()
	@IsOptional()
	@IsString()
	notes?: string;
}

export class GetAvailabilityQuery {
	@ApiProperty({ example: "2025-10-01" })
	@IsDateString()
	from!: string;

	@ApiProperty({ example: "2025-10-31" })
	@IsDateString()
	to!: string;
}
