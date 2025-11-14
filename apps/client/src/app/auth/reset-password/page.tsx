"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

import SenzaLogoBox from "@ui/components/Logo/SenzaLogoBox";
import { Button, Input, Label } from "@ui/components";

import { supabase } from "../../../lib/supabase/client";
import { translateSupabaseError } from "../../../lib/supabaseError";
import PasswordRequirements from "../signup/components/PasswordRequirements";
import { isPasswordValid } from "../signup/utils/passwordValidation";

type Status =
	| { type: "success"; message: string }
	| { type: "error"; message: string }
	| null;

export default function ResetPasswordPage() {
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [status, setStatus] = useState<Status>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!password || !confirmPassword) {
			setStatus({ type: "error", message: "Completa ambos campos para continuar." });
			return;
		}
		if (!isPasswordValid(password)) {
			setStatus({
				type: "error",
				message: "La contraseña debe cumplir con todos los requisitos.",
			});
			return;
		}
		if (password !== confirmPassword) {
			setStatus({ type: "error", message: "Las contraseñas no coinciden." });
			return;
		}

		setStatus(null);
		setIsSubmitting(true);
		try {
			const { error } = await supabase.auth.updateUser({ password });
			if (error) throw error;
			setStatus({
				type: "success",
				message: "¡Listo! Tu contraseña se ha actualizado correctamente. Ahora puedes iniciar sesión.",
			});
			setPassword("");
			setConfirmPassword("");
		} catch (error) {
			const message = translateSupabaseError(error);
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
					<h1 className="font-serif text-4xl">Restablece tu contraseña</h1>
					<p className="text-subtle-foreground text-balance">
						Crea una nueva contraseña segura para continuar disfrutando de Senza.
					</p>
				</div>
				<div className="w-full rounded-2xl bg-white p-6 shadow-soft">
					<form onSubmit={handleSubmit} className="space-y-5">
						<div className="text-left space-y-2">
							<Label htmlFor="password">Nueva contraseña</Label>
							<Input
								id="password"
								type="password"
								value={password}
								onChange={(event) => setPassword(event.target.value)}
								placeholder="Introduce una contraseña segura"
								autoComplete="new-password"
							/>
							<PasswordRequirements password={password} />
						</div>
						<div className="text-left space-y-2">
							<Label htmlFor="confirmPassword">Confirmar contraseña</Label>
							<Input
								id="confirmPassword"
								type="password"
								value={confirmPassword}
								onChange={(event) => setConfirmPassword(event.target.value)}
								placeholder="Vuelve a escribir tu contraseña"
								autoComplete="new-password"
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
							{isSubmitting ? "Actualizando..." : "Actualizar contraseña"}
						</Button>
					</form>
					<p className="mt-6 text-center text-sm text-muted-foreground">
						¿Necesitas iniciar sesión?{" "}
						<Link href="/auth/signin" className="text-primary underline">
							Volver a iniciar sesión
						</Link>
					</p>
				</div>
			</div>
		</main>
	);
}

