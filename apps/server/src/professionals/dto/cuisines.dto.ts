import { ApiProperty } from "@nestjs/swagger";
import { ArrayMinSize, IsArray, IsString } from "class-validator";

export class SetCuisinesDto {
	@ApiProperty({ type: [String], example: ["mediterranean", "japanese"] })
	@IsArray()
	@ArrayMinSize(1)
	@IsString({ each: true })
	cuisineSlugs!: string[];
}
