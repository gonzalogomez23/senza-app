import { Inject, Injectable, NestMiddleware } from "@nestjs/common";
import { Histogram, Counter } from "prom-client";
import { getToken } from "@willsoto/nestjs-prometheus";

@Injectable()
export class MetricsMiddleware implements NestMiddleware {
	constructor(
		@Inject(getToken("http_request_duration_ms")) private hist: Histogram<string>,
		@Inject(getToken("http_requests_total")) private counter: Counter<string>,
	) {}

	use(req: any, res: any, next: () => void) {
		const start = Date.now();
		res.on("finish", () => {
			const route = req.route?.path || req.originalUrl || req.url;
			const labels = { method: req.method, route, status: String(res.statusCode) };
			this.counter.inc(labels);
			this.hist.observe(labels, Date.now() - start);
		});
		next();
	}
}
