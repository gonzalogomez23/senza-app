import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

// For Route Handlers and Server Actions (can modify cookies)
export async function createSupabaseServer() {
	const cookieStore = await cookies();

	return createServerClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
		{
			cookies: {
				getAll() {
					return cookieStore.getAll();
				},
				setAll(cookiesToSet) {
					cookiesToSet.forEach(({ name, value, options }) => {
						cookieStore.set(name, value, options);
					});
				},
			},
		},
	);
}

// For Server Components (read-only, does NOT modify cookies)
// The middleware already handles token refresh automatically
export async function createSupabaseServerReadOnly() {
	const cookieStore = await cookies();

	return createServerClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
		{
			cookies: {
				getAll() {
					return cookieStore.getAll();
				},
				setAll() {
					// No-op: do not modify cookies in Server Components
					// The middleware already handles token refresh
				},
			},
		},
	);
}
