import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsString, IsUrl, Length } from "class-validator";

export class UpdateProfileDto {
	@ApiPropertyOptional({ minLength: 2, maxLength: 60 })
	@IsOptional()
	@IsString()
	@Length(2, 60)
	displayName?: string;

	@ApiPropertyOptional({ maxLength: 1500 })
	@IsOptional()
	@IsString()
	@Length(0, 1500)
	bio?: string;

	@ApiPropertyOptional()
	@IsOptional()
	@IsUrl({
		require_tld: false,
		protocols: ["http", "https", "storage"],
	})
	photoUrl?: string;

	@ApiPropertyOptional()
	@IsOptional()
	@IsUrl({
		require_tld: false,
		protocols: ["http", "https", "storage"],
	})
	introVideoUrl?: string;

	@ApiPropertyOptional()
	@IsOptional()
	@IsUrl({
		require_tld: false,
		protocols: ["http", "https", "storage"],
	})
	videoThumbUrl?: string;

	@ApiPropertyOptional({ example: 2000 })
	@IsOptional()
	minPriceCents?: number;

	@ApiPropertyOptional({ example: 200000 })
	@IsOptional()
	maxPriceCents?: number;
}
