"use client";

import SenzaLogoBox from "@ui/components/Logo/SenzaLogoBox";
import { supabase } from "../../../lib/supabase/client";
import { FormEvent, useState } from "react";
import Image from "next/image";
import { Input, Button, Label } from "@ui/components";
import Link from "next/link";
import PasswordRequirements from "./components/PasswordRequirements";
import { isPasswordValid } from "./utils/passwordValidation";

export default function SignUpPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [err, setErr] = useState<string | null>(null);
	const [message, setMessage] = useState<string | null>(null);

	const signUp = async (e: FormEvent) => {
		e.preventDefault();
		setErr(null);
		setMessage(null);

		if (!isPasswordValid(password)) {
			setErr("La contraseña debe cumplir con todos los requisitos.");
			return;
		}

		if (password !== confirmPassword) {
			setErr("Las contraseñas no coinciden");
			return;
		}

		const { data, error } = await supabase.auth.signUp({
			email,
			password,
		});

		if (error) {
			setErr(error.message);
			return;
		}

		const session = data.session;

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
			window.location.replace("/dashboard");
			return;
		}

		setMessage("Hemos enviado un enlace de verificación a tu correo electrónico.");
	};

	const signUpGoogle = async () => {
		const { error } = await supabase.auth.signInWithOAuth({ provider: "google" });
		if (error) setErr(error.message);
	};

	return (
		<main className="w-full h-screen flex items-center justify-center p-6">
			<div className="w-7xl max-h-[700px] mx-auto bg-white rounded-3xl shadow-lg overflow-hidden flex flex-col lg:flex-row h-full">
				<div className="h-full w-full lg:w-2/5 overflow-y-auto">
					<div className="min-h-full flex flex-col items-center justify-center gap-8 px-4 p-12 lg:py-24">
						<SenzaLogoBox className="w-26 text-primary"/>
						<h1 className="text-4xl font-serif">Crea tu cuenta</h1>
						<div className="max-w-lg max-h- px-6 rounded-2xl w-full">
							<form onSubmit={signUp} className="space-y-6 mb-3">
								<div>
									<Label htmlFor="email">Correo electrónico</Label>
									<Input
										id="email"
										type="email"
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										placeholder="Correo electrónico"
										required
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
										required
									/>
									<PasswordRequirements password={password} />
								</div>
								<div>
									<Label htmlFor="confirm-password">Confirmar contraseña</Label>
									<Input
										id="confirm-password"
										type="password"
										value={confirmPassword}
										onChange={(e) => setConfirmPassword(e.target.value)}
										placeholder="Confirmar contraseña"
										required
									/>
								</div>
								{err && <div className="text-sm text-red-600">{err}</div>}
								{message && <div className="text-sm text-green-600">{message}</div>}
								<Button type="submit" className="w-full">
									Crear cuenta
								</Button>
							</form>
							<button type="button" onClick={signUpGoogle} className="w-full rounded border p-2 mb-3">
								Continuar con Google
							</button>
							<hr className="my-4 border-border" />
							<p className="text-subtle-foreground mb-3">¿Ya tienes una cuenta?</p>
							<Link href="/auth/signin" className="text-primary">
								<Button variant="outline" className="w-full">Inicia sesión</Button>
							</Link>
						</div>
					</div>
				</div>
				<div className="hidden lg:block w-3/5 h-full p-2">
					<Image src="/auth/signup-bg.jpg" alt="Auth background" width={1920} height={1280} className="object-cover w-full h-full rounded-2xl" />
				</div>
			</div>
		</main>
	);
}

