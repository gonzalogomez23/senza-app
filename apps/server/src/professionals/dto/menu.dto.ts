import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsBoolean, IsInt, IsOptional, IsString, IsUrl, Length, Min } from "class-validator";

export class CreateMenuDto {
	@ApiProperty() @IsString() @Length(3, 80) title!: string;
	@ApiProperty() @IsString() @Length(10, 1500) description!: string;
	@ApiProperty({ example: 4500 }) @IsInt() @Min(0) priceCents!: number;
	@ApiPropertyOptional()
	@IsOptional()
	@IsUrl({
		require_tld: false,
		protocols: ["http", "https", "storage"],
	})
	imageUrl?: string;
}

export class UpdateMenuDto {
	@ApiPropertyOptional() @IsOptional() @IsString() @Length(3, 80) title?: string;
	@ApiPropertyOptional() @IsOptional() @IsString() @Length(10, 1500) description?: string;
	@ApiPropertyOptional({ example: 4500 }) @IsOptional() @IsInt() @Min(0) priceCents?: number;
	@ApiPropertyOptional()
	@IsOptional()
	@IsUrl({
		require_tld: false,
		protocols: ["http", "https", "storage"],
	})
	imageUrl?: string;
	@ApiPropertyOptional() @IsOptional() @IsBoolean() isActive?: boolean;
}
