import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwksService } from "../services/jwks.service";

@Injectable()
export class JwtAuthGuard implements CanActivate {
	constructor(private readonly jwks: JwksService) {}

	async canActivate(ctx: ExecutionContext): Promise<boolean> {
		const req = ctx.switchToHttp().getRequest();
		const auth = req.headers["authorization"] as string | undefined;
		if (!auth || !auth.startsWith("Bearer "))
			throw new UnauthorizedException("Missing bearer token");

		const token = auth.slice("Bearer ".length).trim();
		try {
			const payload = await this.jwks.verify(token);
			req.user = {
				supabaseUid: String(payload.sub),
				email: typeof payload["email"] === "string" ? payload["email"] : undefined,
				name:
					typeof payload["user_metadata"]?.["name"] === "string"
						? payload["user_metadata"]["name"]
						: undefined,
			};
			return true;
		} catch (e) {
			throw new UnauthorizedException("Invalid token");
		}
	}
}
