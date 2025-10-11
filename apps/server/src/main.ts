import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { PrismaService } from "./prisma/prisma.service";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	app.enableCors({ origin: process.env.FRONTEND_ORIGIN?.split(",") || true, credentials: true });
	const prisma = app.get(PrismaService);
	await prisma.enableShutdownHooks(app);
	const port = process.env.PORT ? Number(process.env.PORT) : 3000;
	await app.listen(port);
}

bootstrap();
