import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

export async function GET(request: Request) {
	const { searchParams, origin } = new URL(request.url);
	const code = searchParams.get("code");
	const cookieStore = await cookies();
	const supabase = createServerClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
		{
			cookies: {
				getAll: () => cookieStore.getAll(),
				setAll: (cookiesToSet) => {
					cookiesToSet.forEach((c) => {
						cookieStore.set(c.name, c.value, c.options);
					});
				},
			},
		},
	);
	if (code) {
		await supabase.auth.exchangeCodeForSession(code);
	}
	return NextResponse.redirect(`${origin}/dashboard`);
}

export async function POST(request: Request) {
	const body = await request.json().catch(() => ({}));
	const access_token = body?.access_token as string | undefined;
	const refresh_token = body?.refresh_token as string | undefined;

	const cookieStore = await cookies();
	const supabase = createServerClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY! || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
		{
			cookies: {
				getAll: () => cookieStore.getAll(),
				setAll: (cookiesToSet) => {
					cookiesToSet.forEach(({ name, value, options }) => {
						cookieStore.set(name, value, options);
					});
				},
			},
		},
	);

	if (access_token && refresh_token) {
		await supabase.auth.setSession({ access_token, refresh_token });
		return NextResponse.json({ ok: true });
	}

	await supabase.auth.getSession();
	return NextResponse.json({ ok: true });
}
