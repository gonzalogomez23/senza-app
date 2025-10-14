import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TerminusModule } from "@nestjs/terminus";
import { ThrottlerModule } from "@nestjs/throttler";
import { LoggerModule } from "./logger/logger.module";
import { AdminModule } from "./admin/admin.module";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { AuthModule } from "./auth/auth.module";
import { authConfig } from "./config";
import { HealthController } from "./health.controller";
import { MetricsModule } from "./metrics/metrics.module";
import { PrismaModule } from "./prisma/prisma.module";
import { ProfessionalsModule } from "./professionals/professionals.module";
import { PublicModule } from "./public/public.module";
import { UsersModule } from "./users/users.module";

@Module({
	imports: [
		AdminModule,
		AuthModule,
		ConfigModule.forRoot({ isGlobal: true, load: [authConfig] }),
		LoggerModule,
		MetricsModule,
		PrismaModule,
		ProfessionalsModule,
		PublicModule,
		TerminusModule,
		ThrottlerModule.forRoot([
			{
				ttl: 60,
				limit: 10,
			},
		]),
		UsersModule,
	],
	controllers: [AppController, HealthController],
	providers: [AppService],
})
export class AppModule {}
