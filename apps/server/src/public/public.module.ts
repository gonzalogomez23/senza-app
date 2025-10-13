import { Module } from "@nestjs/common";
import { PublicController } from "./controllers/public.controller";
import { PublicService } from "./services/public.service";
import { PrismaModule } from "../prisma/prisma.module";

@Module({
	imports: [PrismaModule],
	controllers: [PublicController],
	providers: [PublicService],
})
export class PublicModule {}
