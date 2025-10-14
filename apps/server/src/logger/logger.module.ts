import { Module, MiddlewareConsumer, NestModule } from "@nestjs/common";
import pinoHttp from "pino-http";
import { v4 as uuid } from "uuid";

@Module({})
export class LoggerModule implements NestModule {
	configure(consumer: MiddlewareConsumer) {
		consumer
			.apply(
				pinoHttp({
					genReqId: (req) => (req.headers["x-request-id"] as string) || uuid(),
					serializers: {
						req: (req) => ({ id: req.id, method: req.method, url: req.url }),
						res: (res) => ({ statusCode: res.statusCode }),
					},
					customSuccessMessage: (req, res) => `${req.method} ${req.url} ${res.statusCode}`,
					customErrorMessage: (req, res, err) =>
						`ERR ${req.method} ${req.url} ${res.statusCode} - ${err}`,
				}),
			)
			.forRoutes("*");
	}
}
