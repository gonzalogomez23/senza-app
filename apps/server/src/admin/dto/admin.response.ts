import { ApiProperty } from "@nestjs/swagger";

export class UserDto {
	@ApiProperty({ example: "John Doe", description: "User's full name" })
	name?: string;

	@ApiProperty({ example: "john.doe@example.com", description: "User's email address" })
	email?: string;
}

export class PendingProfileDto {
	@ApiProperty({ example: "clp123abc456def", description: "Professional profile ID" })
	id?: string;

	@ApiProperty({
		example: "chef-mario-rossi",
		description: "Public slug identifier",
		nullable: true,
	})
	publicSlug?: string | null;

	@ApiProperty({
		example: "Chef Mario Rossi",
		description: "Display name of the chef",
		nullable: true,
	})
	displayName?: string | null;

	@ApiProperty({
		example: "https://example.com/chef-photo.jpg",
		description: "Chef profile photo URL",
		nullable: true,
	})
	photoUrl?: string | null;

	@ApiProperty({ example: "2024-01-15T10:30:00.000Z", description: "Profile creation timestamp" })
	createdAt?: string;

	@ApiProperty({ type: UserDto, description: "Associated user information" })
	user?: UserDto;
}

export class ListPendingResponseDto extends Array<PendingProfileDto> {
	@ApiProperty({
		type: [PendingProfileDto],
		description: "List of professional profiles pending verification",
	})
	profiles?: PendingProfileDto[];
}

export class VerifyProfileResponseDto {
	@ApiProperty({ example: true, description: "Operation success status" })
	ok?: boolean;

	@ApiProperty({ example: "VERIFIED", description: "New profile status after verification" })
	status?: string;
}

export class UnverifyProfileResponseDto {
	@ApiProperty({ example: true, description: "Operation success status" })
	ok?: boolean;

	@ApiProperty({ example: "PUBLISHED", description: "New profile status after unverification" })
	status?: string;
}
