import { Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiTags } from "@nestjs/swagger";

@ApiTags("health")
@Controller("health")
export class HealthController {
	@Get()
	@ApiOkResponse({
		description: "Health check response",
		schema: {
			type: "object",
			properties: {
				ok: {
					type: "boolean",
					example: true,
				},
				ts: {
					type: "string",
					format: "date-time",
					example: "2024-01-01T00:00:00.000Z",
				},
			},
		},
	})
	ping() {
		return { ok: true, ts: new Date().toISOString() };
	}
}
