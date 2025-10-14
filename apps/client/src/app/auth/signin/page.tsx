"use client";

import { supabase } from "../../../lib/supabase/client";
import { FormEvent, useState } from "react";

export default function SignInPage() {
	const [email, setEmail] = useState("chef@test.com");
	const [password, setPassword] = useState("password123");
	const [err, setErr] = useState<string | null>(null);

	const signIn = async (e: FormEvent) => {
		e.preventDefault();
		setErr(null);
		const { error } = await supabase.auth.signInWithPassword({ email, password });
		if (error) return setErr(error.message);
		const { data: sessionData } = await supabase.auth.getSession();
		const session = sessionData.session;
		if (session?.access_token && session.refresh_token) {
			await fetch("/auth/callback", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					access_token: session.access_token,
					refresh_token: session.refresh_token,
				}),
				credentials: "include",
			});
		}
		window.location.replace("/dashboard");
	};

	const signInGoogle = async () => {
		const { error } = await supabase.auth.signInWithOAuth({ provider: "google" });
		if (error) setErr(error.message);
	};

	return (
		<main className="mx-auto max-w-md p-6">
			<h1 className="text-xl font-semibold">Sign in</h1>
			<form onSubmit={signIn} className="mt-4 space-y-3">
				<input
					className="w-full rounded border p-2"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					placeholder="email"
				/>
				<input
					className="w-full rounded border p-2"
					type="password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					placeholder="password"
				/>
				{err && <div className="text-sm text-red-600">{err}</div>}
				<button type="submit" className="w-full rounded bg-black p-2 text-white">
					Sign in
				</button>
			</form>
			<button type="button" onClick={signInGoogle} className="mt-3 w-full rounded border p-2">
				Continue with Google
			</button>
		</main>
	);
}
