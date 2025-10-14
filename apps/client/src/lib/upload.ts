import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
	process.env.NEXT_PUBLIC_SUPABASE_URL!,
	process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
	{ auth: { persistSession: true, autoRefreshToken: true } },
);

const BUCKET = "dev-assets";

export async function uploadImage(file: File, path: string) {
	if (!file.type.startsWith("image/")) throw new Error("Invalid image type");
	if (file.size > 10 * 1024 * 1024) throw new Error("Image too large (max 10MB)");

	const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
		cacheControl: "3600",
		upsert: true,
		contentType: file.type,
	});
	if (error) throw error;
	return { key: path };
}

export async function uploadVideo(file: File, path: string, onProgress?: (p: number) => void) {
	if (!file.type.startsWith("video/")) throw new Error("Invalid video type");
	if (file.size > 200 * 1024 * 1024) throw new Error("Video too large (max 200MB)");

	const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
		cacheControl: "3600",
		upsert: true,
		contentType: file.type,
	});
	if (error) throw error;
	onProgress?.(100);
	return { key: path };
}

export async function uploadThumb(blob: Blob, path: string) {
	const { error } = await supabase.storage.from(BUCKET).upload(path, blob, {
		cacheControl: "3600",
		upsert: true,
		contentType: "image/jpeg",
	});
	if (error) throw error;
	return { key: path };
}
