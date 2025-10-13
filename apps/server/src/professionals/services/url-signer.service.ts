import { Injectable, BadRequestException, NotFoundException } from "@nestjs/common";
import { createClient } from "@supabase/supabase-js";

@Injectable()
export class UrlSignerService {
	private supabase = createClient(
		process.env.SUPABASE_URL!,
		process.env.SUPABASE_SERVICE_ROLE_KEY!,
	);

	async sign(loc?: string | null, expiresSec = 3600) {
		if (!loc) return null;
		if (!loc.startsWith("storage://")) return loc;

		const [, bucket, ...rest] = loc.replace("storage://", "").split("/");
		const key = rest.join("/");

		const { data, error } = await this.supabase.storage
			.from(bucket)
			.createSignedUrl(key, expiresSec);

		if (error) {
			if (error.message?.includes("not found") || error.message?.includes("404")) {
				throw new NotFoundException(`Storage object not found: ${key}`);
			}
			throw new BadRequestException(
				`Failed to sign URL: ${error.message || "Unknown storage error"}`,
			);
		}

		return data.signedUrl;
	}
}
