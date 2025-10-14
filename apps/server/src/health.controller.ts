import { Controller, Get } from "@nestjs/common";
import { HealthCheck, HealthCheckService } from "@nestjs/terminus";
import { Public } from "./auth/decorators/public.decorator";

@Controller("health")
export class HealthController {
	constructor(private health: HealthCheckService) {}

	@Public()
	@Get("live")
	@HealthCheck()
	liveness() {
		return this.health.check([]);
	}

	@Public()
	@Get("ready")
	@HealthCheck()
	readiness() {
		return this.health.check([]);
	}
}
