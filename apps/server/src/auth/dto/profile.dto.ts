import { ApiProperty } from "@nestjs/swagger";

export class ProfileDto {
	@ApiProperty({ nullable: true }) id?: string | null;
	@ApiProperty({ enum: ["DRAFT", "PUBLISHED", "VERIFIED"], nullable: true })
	status?: "DRAFT" | "PUBLISHED" | "VERIFIED" | null;
	@ApiProperty({ nullable: true, description: "Public slug for /chefs/[slug]" })
	slug?: string | null;
}
