import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Logger } from "@nestjs/common";

@Catch()
export class GlobalHttpExceptionFilter implements ExceptionFilter {
	private readonly logger = new Logger(GlobalHttpExceptionFilter.name);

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

		// Log the full error for debugging
		if (status === HttpStatus.INTERNAL_SERVER_ERROR) {
			this.logger.error(
				`Internal Server Error: ${exception.message}`,
				exception.stack,
				`${req.method} ${req.url}`,
			);
		}

		res.status(status).json({
			statusCode: status,
			path: req.url,
			requestId: req.id,
			error: typeof payload === "string" ? payload : payload,
		});
	}
}
