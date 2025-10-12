import { ApiProperty } from "@nestjs/swagger";

export class UserDto {
	@ApiProperty() id!: string;
	@ApiProperty() email!: string;
	@ApiProperty({ nullable: true }) name?: string | null;
	@ApiProperty({ enum: ["CLIENT", "PROFESSIONAL", "ADMIN"] }) role!:
		| "CLIENT"
		| "PROFESSIONAL"
		| "ADMIN";
}
