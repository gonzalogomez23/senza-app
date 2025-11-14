"use client";

import SenzaLogoBox from "@ui/components/Logo/SenzaLogoBox";
import { supabase } from "../../../lib/supabase/client";
import { FormEvent, useState } from "react";
import Image from "next/image";
import { Input, Button, Label } from "@ui/components";
import Link from "next/link";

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
		<main className="w-full h-screen flex items-center justify-center p-6">
			<div className="w-7xl max-h-[700px] mx-auto bg-white rounded-3xl shadow-lg overflow-hidden flex flex-col lg:flex-row h-full">
				<div className="hidden lg:block w-3/5 h-full p-2">
					<Image src="/auth/signin-bg.jpg" alt="Auth background" width={1920} height={1280} className="object-cover w-full h-full rounded-2xl" />
				</div>
				<div className="h-full w-full lg:w-2/5 overflow-y-auto">
					<div className="min-h-full flex flex-col items-center justify-center gap-8 px-4 p-12 lg:py-24">
						<SenzaLogoBox className="w-26 text-primary"/>
						<h1 className="text-4xl font-serif">Inicia sesión</h1>
						<div className="max-w-lg px-6 rounded-2xl w-full">
							<form onSubmit={signIn} className="space-y-5 mb-3">
								<div>
									<Label htmlFor="email">Correo electrónico</Label>
									<Input
										id="email"
										type="email"
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										placeholder="Correo electrónico"
									/>
								</div>
								<div>
									<Label htmlFor="password">Contraseña</Label>
									<Input
										id="password"
										type="password"
										value={password}
										onChange={(e) => setPassword(e.target.value)}
										placeholder="Contraseña"
									/>
									<Link href="/auth/forgot-password" className="underline text-sm mt-3 block">¿Has olvidado tu contraseña?</Link>
								</div>
								{err && <div className="text-sm text-red-600">{err}</div>}
								<Button type="submit" className="w-full">
									Iniciar sesión
								</Button>
							</form>
							<button type="button" onClick={signInGoogle} className="w-full rounded border p-2 mb-3">
								Continue with Google
							</button>
							<hr className="my-4 border-border" />
							<p className="text-subtle-foreground mb-3">Todavía no tienes una cuenta?</p>
							<Link href="/auth/signup" className="text-primary">
								<Button variant="outline" className="w-full">Regístrate</Button>
							</Link>
						</div>
					</div>
				</div>
			</div>
		</main>
	);
}
