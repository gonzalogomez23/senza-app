import { ApiProperty } from "@nestjs/swagger";

export class BootstrapResponseDto {
	@ApiProperty({ example: true }) ok!: boolean;
	@ApiProperty({ example: "cku0v4w6m0000abcde123" })
	userId!: string;
}
