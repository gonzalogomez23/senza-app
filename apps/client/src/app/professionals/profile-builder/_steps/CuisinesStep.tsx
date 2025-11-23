"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@ui/components";
import { cn } from "@ui/lib/utils";

import { nextStep, toStepNumber } from "../_utils/steps";
import { useToast } from "@client/components/ToastProvider";
import { normalizeApiError } from "@client/lib/apiError";
import { SquareCheckBig, X } from "lucide-react";

type Cuisine = { slug: string; label: string };

type Props = {
	accessToken: string;
	profile: any;
};

export default function CuisinesStep({ accessToken, profile }: Props) {
	const router = useRouter();
	const params = useSearchParams();
	const step = toStepNumber(params.get("step"));

	const { show } = useToast();

	const API = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001") + "/api";

	const initialSelected = useMemo<string[]>(() => {
		if (!profile?.cuisines) return [];
		if (
			Array.isArray(profile.cuisines) &&
			profile.cuisines.length &&
			profile.cuisines[0]?.cuisine
		) {
			return profile.cuisines.map((x: any) => x.cuisine.slug);
		}
		return profile.cuisines as string[];
	}, [profile?.cuisines]);

	const [all, setAll] = useState<Cuisine[]>([]);
	const [selected, setSelected] = useState<string[]>(initialSelected);
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const loadCuisines = useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const res = await fetch(`${API}/professionals/cuisines`, {
				headers: { Authorization: `Bearer ${accessToken}` },
				cache: "no-store",
			});
			if (!res.ok) {
				const payload = await res.json().catch(() => ({}));
				throw new Error(payload?.message || "Error al cargar las cocinas");
			}
			const data: Cuisine[] = await res.json();
			setAll(data);
		} catch (e: any) {
			setError(e?.message || "Error al cargar las cocinas");
			show({ variant: "error", title: "Error al cargar las cocinas", message: normalizeApiError(e) });
		} finally {
			setLoading(false);
		}
	}, [API, accessToken, show]);

	useEffect(() => {
		loadCuisines();
	}, [loadCuisines]);

	const toggle = useCallback((slug: string) => {
		setSelected((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
	}, []);

	const save = useCallback(async () => {
		setError(null);
		if (selected.length < 1) {
			setError("Por favor, selecciona al menos una cocina.");
			show({ variant: "warning", message: "Por favor, selecciona al menos una cocina." });
			return;
		}
		setSaving(true);
		try {
			const res = await fetch(`${API}/professionals/cuisines`, {
				method: "POST",
				headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
				body: JSON.stringify({ cuisineSlugs: selected }),
			});
			if (!res.ok) {
				const payload = await res.json().catch(() => ({}));
				throw new Error(payload?.message || "Error al guardar las cocinas");
			}
			show({ variant: "success", message: "Cocinas guardadas" });
			const next = nextStep(step);
			router.push(`/professionals/profile-builder?step=${next}`);
		} catch (e: any) {
			setError(e?.message || "Error al guardar las cocinas");
			show({ variant: "error", title: "Error al guardar las cocinas", message: normalizeApiError(e) });
		} finally {
			setSaving(false);
		}
	}, [API, accessToken, selected, router, step, show]);

	const selectAll = useCallback(() => {
		setSelected(all.map((c) => c.slug));
	}, [all]);

	const clearAll = useCallback(() => {
		setSelected([]);
	}, []);

	return (
		<section className="space-y-6">
			{error && (
				<div className="rounded-xl border border-destructive/20 bg-destructive/10 px-5 py-3 text-sm text-destructive">
					{error}
				</div>
			)}

			<div className="flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
				<div>
					{loading
						? "Cargando cocinas…"
						: `${all.length} opciones • ${selected.length} seleccionadas`}
				</div>
				<div className="flex flex-wrap gap-2">
					<Button
						type="button"
						variant="outline"
						onClick={selectAll}
						disabled={loading || all.length === 0}
						className="px-4"
					>
						Seleccionar todas
						<SquareCheckBig className="w-4 h-4" strokeWidth={2.5} />
					</Button>
					<Button type="button" variant="outline" onClick={clearAll} disabled={loading} className="px-4">
						Limpiar
						<X className="w-4 h-4" strokeWidth={2.5} />
					</Button>
				</div>
			</div>

			<div className="flex flex-wrap gap-2">
				{loading && <div className="col-span-full text-sm text-muted-foreground">Cargando…</div>}
				{!loading &&
					all.map((cuisine) => {
						const active = selected.includes(cuisine.slug);
						return (
							<Button
								key={cuisine.slug}
								type="button"
								variant={active ? "default" : "ghost"}
								className={cn(
									"text-sm relative rounded-lg overflow-hidden transition-all duration-200 ease-in-out border",
									active ? "bg-primary text-primary border-transparent" : "border-border"
								)}
								onClick={() => toggle(cuisine.slug)}
								aria-pressed={active}
							>
								<div
									className={cn(
										"absolute inset-0 border border-primary bg-white rounded-lg rounded-tl-2xl rounded-br-2xl z-[1] transition-all duration-200 ease-in-out",
										active ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
									)}
								/>
								<span className="relative z-[2] transition-colors duration-200">{cuisine.label}</span>
							</Button>
						);
					})}
			</div>

			<div className="flex justify-end">
				<Button type="button" onClick={save} disabled={saving || loading}>
					{saving ? "Guardando…" : "Guardar y continuar"}
				</Button>
			</div>
		</section>
	);
}
