import { registerAs } from "@nestjs/config";

export default registerAs("auth", () => ({
	issuer: process.env.SUPABASE_ISSUER!,
	jwksUrl: process.env.SUPABASE_JWKS_URL!,
	audience: process.env.SUPABASE_AUDIENCE || "authenticated",
}));
