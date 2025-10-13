import { ApiProperty } from "@nestjs/swagger";

export class CuisineDto {
	@ApiProperty({ example: "italian", description: "Cuisine slug identifier" })
	slug?: string;

	@ApiProperty({ example: "Italian", description: "Human-readable cuisine label" })
	label?: string;
}

export class MenuDto {
	@ApiProperty({ example: "Pasta Special", description: "Menu item title" })
	title?: string;

	@ApiProperty({
		example: "Fresh homemade pasta with seasonal ingredients",
		description: "Menu item description",
	})
	description?: string;

	@ApiProperty({ example: 2500, description: "Price in cents" })
	priceCents?: number;

	@ApiProperty({
		example: "https://example.com/pasta.jpg",
		description: "Menu item image URL",
		nullable: true,
	})
	imageUrl?: string | null;
}

export class PublicProfileResponseDto {
	@ApiProperty({ example: "chef-mario-rossi", description: "Public slug identifier" })
	slug?: string;

	@ApiProperty({ example: "Chef Mario Rossi", description: "Display name of the chef" })
	displayName?: string;

	@ApiProperty({
		example: "Experienced Italian chef with 15 years in fine dining",
		description: "Chef biography",
	})
	bio?: string;

	@ApiProperty({
		example: "https://example.com/chef-photo.jpg",
		description: "Chef profile photo URL",
		nullable: true,
	})
	photoUrl?: string | null;

	@ApiProperty({
		example: "https://example.com/intro-video.mp4",
		description: "Chef introduction video URL",
		nullable: true,
	})
	introVideoUrl?: string | null;

	@ApiProperty({
		example: "https://example.com/video-thumb.jpg",
		description: "Video thumbnail URL",
		nullable: true,
	})
	videoThumbUrl?: string | null;

	@ApiProperty({
		type: [CuisineDto],
		description: "List of cuisines the chef specializes in",
	})
	cuisines?: CuisineDto[];

	@ApiProperty({
		type: [MenuDto],
		description: "List of active menus offered by the chef",
	})
	menus?: MenuDto[];

	@ApiProperty({
		type: [String],
		example: ["2024-01-15", "2024-01-16", "2024-01-20"],
		description: "Array of available dates in YYYY-MM-DD format",
	})
	availability?: string[];

	@ApiProperty({
		example: "VERIFIED",
		description: "Profile verification status",
	})
	status?: string;
}
