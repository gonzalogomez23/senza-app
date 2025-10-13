import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";

@Catch()
export class GlobalHttpExceptionFilter implements ExceptionFilter {
	catch(exception: any, host: ArgumentsHost) {
		const ctx = host.switchToHttp();
		const res = ctx.getResponse();
		const req = ctx.getRequest();

		const status =
			exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
		const payload =
			exception instanceof HttpException
				? exception.getResponse()
				: { message: "Internal Server Error" };

		res.status(status).json({
			statusCode: status,
			path: req.url,
			requestId: req.id,
			error: typeof payload === "string" ? payload : payload,
		});
	}
}
