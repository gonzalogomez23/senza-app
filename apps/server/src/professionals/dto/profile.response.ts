import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CuisineDto {
	@ApiProperty() id!: string;
	@ApiProperty() slug!: string;
	@ApiProperty() label!: string;
}

export class ProfessionalCuisineDto {
	@ApiProperty() professionalProfileId!: string;
	@ApiProperty() cuisineId!: string;
	@ApiProperty() cuisine!: CuisineDto;
}

export class MenuDto {
	@ApiProperty() id!: string;
	@ApiProperty() professionalProfileId!: string;
	@ApiProperty() title!: string;
	@ApiProperty() description!: string;
	@ApiProperty() priceCents!: number;
	@ApiPropertyOptional() imageUrl?: string;
	@ApiProperty() isActive!: boolean;
	@ApiProperty() createdAt!: Date;
	@ApiProperty() updatedAt!: Date;
}

export class AvailabilityDto {
	@ApiProperty() id!: string;
	@ApiProperty() professionalProfileId!: string;
	@ApiProperty() date!: Date;
	@ApiProperty() isAvailable!: boolean;
	@ApiPropertyOptional() notes?: string;
}

export class ProfessionalProfileResponseDto {
	@ApiProperty() id!: string;
	@ApiProperty() userId!: string;
	@ApiPropertyOptional() displayName?: string;
	@ApiPropertyOptional() bio?: string;
	@ApiPropertyOptional() photoUrl?: string;
	@ApiPropertyOptional() introVideoUrl?: string;
	@ApiPropertyOptional() videoThumbUrl?: string;
	@ApiProperty({ enum: ["DRAFT", "PUBLISHED", "VERIFIED"] }) status!: string;
	@ApiPropertyOptional() publicSlug?: string;
	@ApiPropertyOptional() minPriceCents?: number;
	@ApiPropertyOptional() maxPriceCents?: number;
	@ApiProperty({ type: [ProfessionalCuisineDto] }) cuisines!: ProfessionalCuisineDto[];
	@ApiProperty({ type: [MenuDto] }) menus!: MenuDto[];
	@ApiProperty({ type: [AvailabilityDto] }) availability!: AvailabilityDto[];
	@ApiProperty() createdAt!: Date;
	@ApiProperty() updatedAt!: Date;
}

export class UpdateProfileResponseDto {
	@ApiProperty() id!: string;
	@ApiProperty() userId!: string;
	@ApiPropertyOptional() displayName?: string;
	@ApiPropertyOptional() bio?: string;
	@ApiPropertyOptional() photoUrl?: string;
	@ApiPropertyOptional() introVideoUrl?: string;
	@ApiPropertyOptional() videoThumbUrl?: string;
	@ApiProperty({ enum: ["DRAFT", "PUBLISHED", "VERIFIED"] }) status!: string;
	@ApiPropertyOptional() publicSlug?: string;
	@ApiPropertyOptional() minPriceCents?: number;
	@ApiPropertyOptional() maxPriceCents?: number;
	@ApiProperty() createdAt!: Date;
	@ApiProperty() updatedAt!: Date;
}

export class ReserveSlugResponseDto {
	@ApiProperty() id!: string;
	@ApiProperty() userId!: string;
	@ApiPropertyOptional() displayName?: string;
	@ApiPropertyOptional() bio?: string;
	@ApiPropertyOptional() photoUrl?: string;
	@ApiPropertyOptional() introVideoUrl?: string;
	@ApiPropertyOptional() videoThumbUrl?: string;
	@ApiProperty({ enum: ["DRAFT", "PUBLISHED", "VERIFIED"] }) status!: string;
	@ApiPropertyOptional() publicSlug?: string;
	@ApiPropertyOptional() minPriceCents?: number;
	@ApiPropertyOptional() maxPriceCents?: number;
	@ApiProperty() createdAt!: Date;
	@ApiProperty() updatedAt!: Date;
}

export class PublishProfileResponseDto {
	@ApiProperty() ok!: boolean;
	@ApiProperty({ enum: ["DRAFT", "PUBLISHED", "VERIFIED"] }) status!: string;
}
