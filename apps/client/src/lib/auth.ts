import { createSupabaseServerReadOnly } from "./supabase/server";

export async function requireSession() {
	const supabase = await createSupabaseServerReadOnly();
	const { data } = await supabase.auth.getSession();
	const session = data.session;
	if (!session) return { session: null, accessToken: null, supabase };
	return { session, accessToken: session.access_token, supabase };
}
