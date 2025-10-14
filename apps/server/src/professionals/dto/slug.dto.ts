import { ApiProperty } from "@nestjs/swagger";
import { IsString, Matches, Length } from "class-validator";

export class ReserveSlugDto {
	@ApiProperty({ example: "chef-alejandro" })
	@IsString()
	@Length(3, 48)
	@Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
		message: "slug must be kebab-case: letters/digits with hyphens",
	})
	slug!: string;
}
