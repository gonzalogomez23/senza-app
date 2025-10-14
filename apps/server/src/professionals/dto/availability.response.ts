import { ApiProperty } from "@nestjs/swagger";
import { AvailabilityDto } from "./profile.response";

export class GetAvailabilityResponseDto extends Array<AvailabilityDto> {
	@ApiProperty({ type: [AvailabilityDto], isArray: true })
	declare items: AvailabilityDto[];
}

export class UpsertAvailabilityResponseDto extends AvailabilityDto {}

export class DeleteAvailabilityResponseDto {
	@ApiProperty() ok!: boolean;
}
