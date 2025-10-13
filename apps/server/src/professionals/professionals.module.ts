import { Module } from "@nestjs/common";
import { JwksService } from "../auth/services/jwks.service";
import { ProfessionalsController } from "./controllers/professionals.controller";
import { ProfessionalsService } from "./services/professionals.service";
import { PrismaModule } from "../prisma/prisma.module";
import { UrlSignerService } from "./services/url-signer.service";

@Module({
	imports: [PrismaModule],
	controllers: [ProfessionalsController],
	providers: [JwksService, ProfessionalsService, UrlSignerService],
	exports: [ProfessionalsService],
})
export class ProfessionalsModule {}
