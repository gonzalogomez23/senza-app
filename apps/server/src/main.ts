import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import helmet from "helmet";
import { AppModule } from "./app.module";
import { GlobalHttpExceptionFilter } from "./common/filters/http-exception.filter";
import { PrismaService } from "./prisma/prisma.service";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	app.enableCors({ origin: process.env.FRONTEND_ORIGIN?.split(",") || true, credentials: true });

	app.setGlobalPrefix("api");

	app.use(
		helmet({
			crossOriginOpenerPolicy: { policy: "same-origin" },
			crossOriginEmbedderPolicy: false, // allow <video> signed URLs
		}),
	);

	app.enableCors({
		origin: [
			"http://localhost:3001",
			"http://localhost:3002",
			"http://localhost:3003",
			"https://www.senzaapp.com",
			"https://client.senzaapp.com",
		],
		credentials: true,
		allowedHeaders: ["Content-Type", "Authorization"],
		methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
	});

	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true,
			forbidNonWhitelisted: true,
			transform: true,
			transformOptions: {
				enableImplicitConversion: true,
			},
		}),
	);

	app.useGlobalFilters(new GlobalHttpExceptionFilter());

	const prisma = app.get(PrismaService);
	await prisma.enableShutdownHooks(app);

	const config = new DocumentBuilder()
		.setTitle("Senza API")
		.setDescription("REST API for the Senza platform")
		.setVersion("0.0.0")
		.addBearerAuth({ type: "http", scheme: "bearer", bearerFormat: "JWT", in: "header" }, "bearer")
		.addServer(process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000")
		.build();

	const document = SwaggerModule.createDocument(app, config, {
		include: [AppModule],
		deepScanRoutes: true,
	});

	SwaggerModule.setup("/docs", app, document, {
		swaggerOptions: {
			persistAuthorization: true,
			docExpansion: "list",
			tagsSorter: "alpha",
			operationsSorter: "alpha",
		},
		customSiteTitle: "Private Chef API Docs",
	});

	app.getHttpAdapter().get("/docs-json", (_req, res) => res.json(document));

	const port = process.env.PORT ? Number(process.env.PORT) : 3000;
	await app.listen(port);
}

bootstrap();
