import { Controller, Get, Res } from "@nestjs/common";
import { register } from "prom-client";
import { Public } from "../../auth/decorators/public.decorator";
import type { Response } from "express";

@Controller("metrics")
export class MetricsController {
	@Public()
	@Get()
	async getMetrics(@Res() res: Response) {
		const metrics = await register.metrics();
		res.set("Content-Type", register.contentType);
		res.send(metrics);
	}
}
