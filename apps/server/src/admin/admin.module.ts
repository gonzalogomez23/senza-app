import { Module } from "@nestjs/common";
import { JwksService } from "../auth/services/jwks.service";
import { AdminController } from "./controllers/admin.controller";
import { ProfessionalsModule } from "../professionals/professionals.module";

@Module({
	imports: [ProfessionalsModule],
	controllers: [AdminController],
	providers: [JwksService],
})
export class AdminModule {}
