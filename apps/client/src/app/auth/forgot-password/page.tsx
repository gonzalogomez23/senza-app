"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";

import SenzaLogoBox from "@ui/components/Logo/SenzaLogoBox";
import { Button, Input, Label } from "@ui/components";

import { supabase } from "../../../lib/supabase/client";

type Status =
	| { type: "success"; message: string }
	| { type: "error"; message: string }
	| null;

export default function ForgotPasswordPage() {
	const [email, setEmail] = useState("");
	const [status, setStatus] = useState<Status>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);

	const resetRedirectUrl = useMemo(() => {
		if (typeof window === "undefined") return undefined;
		const fallbackUrl = `${window.location.origin}/auth/update-password`;
		const envUrl = process.env.NEXT_PUBLIC_SUPABASE_PASSWORD_RESET_REDIRECT;
		return envUrl ? envUrl : fallbackUrl;
	}, []);

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!email) {
			setStatus({ type: "error", message: "Por favor, introduce tu correo electrónico." });
			return;
		}
		setStatus(null);
		setIsSubmitting(true);
		try {
			const { error } = await supabase.auth.resetPasswordForEmail(email, {
				redirectTo: resetRedirectUrl,
			});
			if (error) throw error;
			setStatus({
				type: "success",
				message: "Si tu correo está registrado, recibirás instrucciones para restablecer tu contraseña.",
			});
		} catch (error) {
			const message = error instanceof Error ? error.message : "Ha ocurrido un error inesperado.";
			setStatus({ type: "error", message });
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<main className="flex min-h-screen w-full items-center justify-center bg-muted/20 px-4 py-16">
			<div className="flex w-full max-w-lg flex-col items-center gap-8 text-center">
				<SenzaLogoBox className="w-26 text-primary" />
				<div className="space-y-3">
					<h1 className="font-serif text-4xl">¿Olvidaste tu contraseña?</h1>
					<p className="text-subtle-foreground">
						Introduce tu correo electrónico y te enviaremos un enlace para crear una nueva contraseña.
					</p>
				</div>
				<div className="w-full rounded-2xl bg-white p-6 shadow-soft">
					<form onSubmit={handleSubmit} className="space-y-5">
						<div className="text-left">
							<Label htmlFor="email">Correo electrónico</Label>
							<Input
								id="email"
								type="email"
								value={email}
								onChange={(event) => setEmail(event.target.value)}
								placeholder="correo@ejemplo.com"
								autoComplete="email"
								required
							/>
						</div>
						{status && (
							<div
								className={`rounded-md border px-3 py-2 text-sm ${
									status.type === "success"
										? "border-green-200 bg-green-50 text-green-700"
										: "border-red-200 bg-red-50 text-red-700"
								}`}
							>
								{status.message}
							</div>
						)}
						<Button type="submit" className="w-full" disabled={isSubmitting}>
							{isSubmitting ? "Enviando..." : "Enviar enlace de recuperación"}
						</Button>
					</form>
					<p className="mt-6 text-center text-sm text-muted-foreground">
						¿Recordaste tu contraseña?{" "}
						<Link href="/auth/signin" className="text-primary underline">
							Volver a iniciar sesión
						</Link>
					</p>
				</div>
			</div>
		</main>
	);
}

