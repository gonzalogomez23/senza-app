import type { MetadataRoute } from "next";
const base = process.env.NEXT_PUBLIC_SITE_URL!;

export default function sitemap(): MetadataRoute.Sitemap {
	const now = new Date().toISOString();
	return [{ url: `${base}/`, lastModified: now, changeFrequency: "daily", priority: 1 }];
}
