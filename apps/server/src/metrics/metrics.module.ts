import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { PrometheusModule } from "@willsoto/nestjs-prometheus";
import { makeCounterProvider, makeHistogramProvider } from "@willsoto/nestjs-prometheus";
import { MetricsController } from "./controllers/metrics.controller";
import { MetricsMiddleware } from "./middlewares/metrics.middleware";

@Module({
	imports: [PrometheusModule.register()],
	controllers: [MetricsController],
	providers: [
		makeCounterProvider({
			name: "http_requests_total",
			help: "Total HTTP requests",
			labelNames: ["method", "route", "status"],
		}),
		makeHistogramProvider({
			name: "http_request_duration_ms",
			help: "HTTP duration (ms)",
			labelNames: ["method", "route", "status"],
		}),
		MetricsMiddleware,
	],
	exports: [PrometheusModule],
})
export class MetricsModule implements NestModule {
	configure(consumer: MiddlewareConsumer) {
		consumer.apply(MetricsMiddleware).forRoutes("*");
	}
}
