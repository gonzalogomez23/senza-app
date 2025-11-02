"use client";

import { useState, FormEvent } from "react";
import { Button, Input } from "@ui/index";
import Image from "next/image";
import { motion } from "motion/react";

export default function Waitlist() {
	const [email, setEmail] = useState("");
	const [loading, setLoading] = useState(false);
	const [success, setSuccess] = useState<string | null>(null);
	const [error, setError] = useState<string | null>(null);

	async function onSubmit(e: FormEvent) {
		e.preventDefault();
		setError(null);
		setSuccess(null);

		if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			setError("Por favor, introduce un email válido.");
			return;
		}

		try {
			setLoading(true);
			const res = await fetch("/api/waitlist", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email }),
			});

			if (!res.ok) {
				throw new Error("No se pudo enviar tu solicitud. Inténtalo de nuevo.");
			}

			setSuccess("¡Listo! Te hemos añadido a la lista de espera.");
			setEmail("");
		} catch (err: any) {
			setError(err?.message || "Ha ocurrido un error. Inténtalo más tarde.");
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="relative w-full">
			<section className="lg:min-h-[600px] relative z-20 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 section-landing py-16">
				<div className="h-full flex flex-col items-start justify-center max-w-2xl gap-6 lg:pb-24">
					<motion.h2
						className="text-2xl lg:text-4xl font-semibold text-white leading-tight"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.5 }}
						transition={{ duration: 0.5, delay: 0.1 }}
					>
						Senza está en camino
					</motion.h2>

					<motion.p
						className="text-md sm:text-xl text-white leading-relaxed"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.5 }}
						transition={{ duration: 0.5, delay: 0.2 }}
					>
						Senza está a punto de llegar.
						<br />
						Estamos preparando una nueva forma de vivir la hospitalidad privada. Únete a nuestra
						lista para ser de los primeros en descubrirla.
					</motion.p>

					<form onSubmit={onSubmit} className="w-full max-w-sm">
						<div className="flex w-full items-center gap-2 py-3">
							<Input
								id="email"
								type="email"
								placeholder="Email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								className="placeholder:text-white text-white bg-transparent border-white focus-visible:ring-primary focus-visible:border-none focus-visible:ring-offset-0"
								aria-invalid={!!error}
								aria-describedby="waitlist-status"
							/>
							<Button
								type="submit"
								disabled={loading}
								className="cursor-pointer text-white bg-primary hover:bg-primary/90 disabled:opacity-70 disabled:cursor-not-allowed"
							>
								{loading ? "Enviando…" : "Apúntate"}
							</Button>
						</div>
						<div id="waitlist-status" className="min-h-6 text-sm">
							{error && <p className="text-red-300">{error}</p>}
							{success && <p className="text-green-300">{success}</p>}
						</div>
					</form>
				</div>
			</section>
			<div className="bg-gradient-to-r from-black/90 to-black/70 lg:to-black/20 absolute w-full h-full top-0 left-0 z-10"></div>
			<div className="absolute w-full h-full top-0 left-0 z-0">
				<Image
					src="/images/background-waitlist.webp"
					alt="Profesionales gastronómicos"
					width={766}
					height={1013}
					className="w-full h-full object-cover object-[center_80%]"
					priority
				/>
			</div>
		</div>
	);
}
