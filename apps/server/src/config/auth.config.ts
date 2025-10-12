import { registerAs } from "@nestjs/config";

export default registerAs("auth", () => ({
	issuer: process.env.SUPABASE_ISSUER_URL!,
	jwksUrl: process.env.SUPABASE_JWKS_URL!,
	jwtSecret: process.env.JWT_SECRET!,
	audience: process.env.SUPABASE_AUDIENCE || "authenticated",
}));
