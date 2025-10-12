import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import jwksClient from "jwks-rsa";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "../auth.types";

@Injectable()
export class JwksService {
	private readonly client: jwksClient.JwksClient;
	private readonly jwtSecret: string;
	private readonly issuer: string;
	private readonly audience: string;

	constructor(private cfg: ConfigService) {
		this.client = jwksClient({
			jwksUri: this.cfg.get<string>("auth.jwksUrl")!,
			cache: true,
			cacheMaxEntries: 5,
			cacheMaxAge: 10 * 60 * 1000,
			rateLimit: true,
			jwksRequestsPerMinute: 5,
		});
		this.jwtSecret = this.cfg.get<string>("auth.jwtSecret")!;
		this.issuer = this.cfg.get<string>("auth.issuer")!;
		this.audience = this.cfg.get<string>("auth.audience")!;
	}

	async verify(token: string): Promise<JwtPayload> {
		return new Promise((resolve, reject) => {
			jwt.verify(
				token,
				this.jwtSecret,
				{
					algorithms: ["HS256"],
					issuer: this.issuer,
					audience: this.audience,
				},
				(err, decoded) => {
					if (err || !decoded) return reject(err);
					resolve(decoded as JwtPayload);
				},
			);
		});
	}
}
