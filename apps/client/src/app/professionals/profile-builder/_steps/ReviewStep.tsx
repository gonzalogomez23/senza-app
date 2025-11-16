"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { Badge, Button } from "@ui/components";

import { useToast } from "@client/components/ToastProvider";
import { normalizeApiError } from "@client/lib/apiError";

type Props = {
	accessToken: string;
	profile: any;
};

const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001") + "/api";

export default function ReviewStep({ accessToken, profile }: Props) {
	const router = useRouter();
	const [publishing, setPublishing] = useState(false);
	const [err, setErr] = useState<string | null>(null);
	const [success, setSuccess] = useState(false);

	const { show } = useToast();

	const publish = useCallback(async () => {
		setErr(null);
		setPublishing(true);
		setSuccess(false);
		try {
			const res = await fetch(`${API_BASE}/professionals/profile/publish`, {
				method: "POST",
				headers: { Authorization: `Bearer ${accessToken}` },
			});
			if (!res.ok) {
				const payload = await res.json().catch(() => ({}));
				throw new Error(payload?.message || "Failed to publish");
			}
			setSuccess(true);
			show({ variant: "success", message: "Profile submitted for review" });
		} catch (e: any) {
			setErr(e?.message || "Failed to publish profile");
			show({ variant: "error", title: "Publish failed", message: normalizeApiError(e) });
		} finally {
			setPublishing(false);
		}
	}, [accessToken, show]);

	const editStep = useCallback(
		(n: number) => {
			router.push(`/professionals/profile-builder?step=${n}`);
		},
		[router],
	);

	const missing: string[] = [];
	if (!profile.photoUrl) missing.push("Foto de perfil");
	if (!profile.introVideoUrl) missing.push("Video de presentación");
	if (!profile.cuisines?.length) missing.push("Cocinas seleccionadas");
	if (!profile.menus?.length) missing.push("Menús creados");

	return (
		<section className="space-y-7 text-left">
			<div className="space-y-2">
				<h2 className="text-2xl font-semibold text-foreground">Revisa tu perfil</h2>
				<p className="text-sm text-muted-foreground">
					Asegúrate de que toda la información esté completa antes de enviarla para revisión.
				</p>
			</div>

			{err && (
				<div className="rounded-xl border border-destructive/20 bg-destructive/10 px-5 py-3 text-sm text-destructive">
					{err}
				</div>
			)}
			{success && (
				<div className="rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm text-emerald-700">
					Tu perfil ha sido enviado para revisión. Te avisaremos en cuanto se verifique.
				</div>
			)}

			<div className="grid gap-5">
				<div className="rounded-2xl border border-border/60 bg-white/80 p-5 shadow-xs">
					<div className="flex flex-wrap items-center justify-between gap-3">
						<div>
							<h3 className="text-base font-semibold text-foreground">Foto de perfil</h3>
							<p className="text-sm text-muted-foreground">
								Una imagen clara genera confianza en tus clientes.
							</p>
						</div>
						<Button type="button" variant="ghost" onClick={() => editStep(1)}>
							Editar
						</Button>
					</div>
					<div className="mt-4">
						{profile.photoUrl ? (
							<img
								src={profile.photoUrl}
								alt="Foto de perfil"
								className="h-24 w-24 rounded-full object-cover"
							/>
						) : (
							<Badge variant="destructive">Pendiente</Badge>
						)}
					</div>
				</div>

				<div className="rounded-2xl border border-border/60 bg-white/80 p-5 shadow-xs">
					<div className="flex flex-wrap items-center justify-between gap-3">
						<div>
							<h3 className="text-base font-semibold text-foreground">Video de presentación</h3>
							<p className="text-sm text-muted-foreground">
								Presenta tu estilo y personalidad con un video breve.
							</p>
						</div>
						<Button type="button" variant="ghost" onClick={() => editStep(1)}>
							Editar
						</Button>
					</div>
					<div className="mt-4">
						{profile.introVideoUrl ? (
							<video
								controls
								poster={profile.videoThumbUrl || undefined}
								className="aspect-video w-full max-w-md rounded-xl border"
								src={profile.introVideoUrl}
							/>
						) : (
							<Badge variant="destructive">Pendiente</Badge>
						)}
					</div>
				</div>

				<div className="rounded-2xl border border-border/60 bg-white/80 p-5 shadow-xs">
					<div className="flex flex-wrap items-center justify-between gap-3">
						<div>
							<h3 className="text-base font-semibold text-foreground">Cocinas</h3>
							<p className="text-sm text-muted-foreground">
								Escoge los estilos culinarios que dominas para destacar tu expertise.
							</p>
						</div>
						<Button type="button" variant="ghost" onClick={() => editStep(2)}>
							Editar
						</Button>
					</div>
					<div className="mt-4 flex flex-wrap gap-2">
						{profile.cuisines?.length ? (
							profile.cuisines.map((cuisine: any) => (
								<Badge key={cuisine.slug || cuisine.cuisine?.slug} variant="outline">
									{cuisine.label || cuisine.cuisine?.label}
								</Badge>
							))
						) : (
							<Badge variant="destructive">Pendiente</Badge>
						)}
					</div>
				</div>

				<div className="rounded-2xl border border-border/60 bg-white/80 p-5 shadow-xs">
					<div className="flex flex-wrap items-center justify-between gap-3">
						<div>
							<h3 className="text-base font-semibold text-foreground">Menús</h3>
							<p className="text-sm text-muted-foreground">
								Detalla tus propuestas con precio por persona y descripción.
							</p>
						</div>
						<Button type="button" variant="ghost" onClick={() => editStep(3)}>
							Editar
						</Button>
					</div>
					<div className="mt-4">
						{profile.menus?.length ? (
							<ul className="space-y-1 text-sm text-foreground">
								{profile.menus.map((menu: any) => (
									<li key={menu.id}>
										<span className="font-medium">{menu.title}</span> · €
										{(menu.priceCents / 100).toFixed(2)}
									</li>
								))}
							</ul>
						) : (
							<Badge variant="destructive">Pendiente</Badge>
						)}
					</div>
				</div>

				<div className="rounded-2xl border border-border/60 bg-white/80 p-5 shadow-xs">
					<div className="flex flex-wrap items-center justify-between gap-3">
						<div>
							<h3 className="text-base font-semibold text-foreground">Disponibilidad</h3>
							<p className="text-sm text-muted-foreground">
								Asegúrate de que el calendario refleje correctamente tus fechas libres.
							</p>
						</div>
						<Button type="button" variant="ghost" onClick={() => editStep(4)}>
							Editar
						</Button>
					</div>
					<p className="mt-4 text-sm text-muted-foreground">
						Revisa tu calendario para confirmar que los días seleccionados son correctos.
					</p>
				</div>
			</div>

			{missing.length > 0 && (
				<div className="rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-800">
					Faltan algunos campos obligatorios:
					<span className="ml-1 font-medium">{missing.join(", ")}</span>
				</div>
			)}

			<div className="flex justify-end">
				<Button type="button" onClick={publish} disabled={publishing || missing.length > 0}>
					{publishing ? "Enviando…" : "Enviar para revisión"}
				</Button>
			</div>
		</section>
	);
}
