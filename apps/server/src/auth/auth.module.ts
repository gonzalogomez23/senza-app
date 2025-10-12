import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { AuthController } from "./controllers/auth.controller";
import { JwksService } from "./services/jwks.service";
import { RolesGuard } from "./guards/roles.guard";
import { UsersModule } from "../users/users.module";

@Module({
	imports: [UsersModule],
	controllers: [AuthController],
	providers: [JwksService, { provide: APP_GUARD, useClass: RolesGuard }],
})
export class AuthModule {}
