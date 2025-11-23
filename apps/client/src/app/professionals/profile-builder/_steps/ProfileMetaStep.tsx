"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Input, Label, Textarea } from "@ui/components";

import { toStepNumber, nextStep } from "../_utils/steps";
import { useToast } from "@client/components/ToastProvider";
import { normalizeApiError } from "@client/lib/apiError";

const schema = z.object({
	displayName: z.string().min(2, "Name too short").max(60, "Name too long"),
	bio: z.string().max(1500, "Bio too long").optional().or(z.literal("")),
	slug: z
		.string()
		.min(3, "At least 3 chars")
		.max(48, "Max 48 chars")
		.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens"),
});

type FormState = z.infer<typeof schema>;

function kebab(input: string) {
	return input
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

type Props = {
	accessToken: string;
	me: any;
	profile: any;
	apiBase?: string;
};

export default function ProfileMetaStep({ accessToken, me, profile, apiBase }: Props) {
	const router = useRouter();
	const params = useSearchParams();
	const step = toStepNumber(params.get("step"));
	const { show } = useToast();

	const API = `${apiBase ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001"}/api`;

	const initial: FormState = useMemo(
		() => ({
			displayName: profile?.displayName || me?.user?.name || "",
			bio: profile?.bio || "",
			slug: profile?.publicSlug || "",
		}),
		[profile?.displayName, profile?.bio, profile?.publicSlug, me?.user?.name],
	);

	const [form, setForm] = useState<FormState>(initial);
	const [errors, setErrors] = useState<Record<string, string>>({});
	const [checking, setChecking] = useState(false);
	const [isDirty, setDirty] = useState(false);
	const [saving, setSaving] = useState(false);
	const [slugAvailable, setSlugAvailable] = useState<boolean | null>(null);

	useEffect(() => {
		if (!initial.slug && form.displayName && !form.slug) {
			setForm((f) => ({ ...f, slug: kebab(form.displayName) }));
		}
	}, [form.displayName, initial.slug, form.slug]);

	useEffect(() => {
		const handler = (e: BeforeUnloadEvent) => {
			if (!isDirty) return;
			e.preventDefault();
			e.returnValue = "";
		};
		window.addEventListener("beforeunload", handler);
		return () => window.removeEventListener("beforeunload", handler);
	}, [isDirty]);

	const setField = useCallback((k: keyof FormState, v: string) => {
		setDirty(true);
		setErrors((e) => ({ ...e, [k]: "" }));
		setForm((f) => ({ ...f, [k]: v }));
	}, []);

	const checkSlug = useCallback(async () => {
		if (!form.slug) return;
		const parsed = schema.pick({ slug: true }).safeParse({ slug: form.slug });
		if (!parsed.success) {
			setSlugAvailable(null);
			setErrors((e) => ({ ...e, slug: parsed.error.issues[0]?.message ?? "Invalid slug" }));
			return;
		}
		setChecking(true);
		try {
			const res = await fetch(`${API}/professionals/profile/slug`, {
				method: "POST",
				headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
				body: JSON.stringify({ slug: form.slug }),
			});
			if (res.ok) {
				setSlugAvailable(true);
				setErrors((e) => ({ ...e, slug: "" }));
			} else {
				const payload = await res.json().catch(() => ({}));
				setSlugAvailable(false);
				setErrors((e) => ({ ...e, slug: payload?.message || "Slug is taken" }));
			}
		} catch {
			setSlugAvailable(null);
			show({ variant: "error", title: "Slug check failed", message: "Could not check slug" });
		} finally {
			setChecking(false);
		}
	}, [API, accessToken, form.slug, show]);

	const onSave = useCallback(async () => {
		setErrors({});
		const parsed = schema.safeParse(form);
		if (!parsed.success) {
			const map: Record<string, string> = {};
			parsed.error.issues.forEach((i) => {
				map[i.path[0] as string] = i.message;
			});
			setErrors(map);
			return;
		}

		setSaving(true);
		try {
			if (form.slug && form.slug !== profile?.publicSlug) {
				const r = await fetch(`${API}/professionals/profile/slug`, {
					method: "POST",
					headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
					body: JSON.stringify({ slug: form.slug }),
				});
				if (!r.ok) {
					const err = await r.json().catch(() => ({}));
					throw new Error(err?.message || "Slug reservation failed");
				}
			}

			const p = await fetch(`${API}/professionals/profile`, {
				method: "PATCH",
				headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
				body: JSON.stringify({
					displayName: form.displayName,
					bio: form.bio,
				}),
			});
			if (!p.ok) {
				const err = await p.json().catch(() => ({}));
				throw new Error(err?.message || "Failed to save profile");
			}

			setDirty(false);
			show({ variant: "success", message: "Profile saved" });
			const next = nextStep(step);
			router.push(`/professionals/profile-builder?step=${next}`);
		} catch (e: any) {
			show({ variant: "error", title: "Save failed", message: normalizeApiError(e) });
		} finally {
			setSaving(false);
		}
	}, [API, accessToken, form, profile?.publicSlug, router, step, show]);

	return (
		<section className="flex flex-col items-stretch sm:items-center justify-center lg:grid gap-8 lg:grid-cols-2">
			{errors.form && (
				<div className="rounded-xl border border-destructive/20 bg-destructive/10 px-5 py-3 text-sm text-destructive col-span-1 lg:col-span-2">
					{errors.form}
				</div>
			)}

			<div className="space-y-2 text-left col-span-1 w-fit">
				<Label htmlFor="display-name">Nombre público</Label>
				<Input
					id="display-name"
					placeholder="Ej. Chef Alejandro"
					value={form.displayName}
					onChange={(event) => setField("displayName", event.target.value)}
					aria-invalid={Boolean(errors.displayName)}
				/>
				{errors.displayName && <p className="text-sm text-destructive">{errors.displayName}</p>}
			</div>

			<div className="space-y-2 text-left col-span-1 lg:row-span-2">
				<Label htmlFor="bio">Biografía</Label>
				<Textarea
					id="bio"
					rows={8}
					className="min-h-36"
					placeholder="Cuéntanos tu experiencia y estilo culinario."
					value={form.bio}
					onChange={(event) => setField("bio", event.target.value)}
					aria-invalid={Boolean(errors.bio)}
				/>
				{errors.bio && <p className="text-sm text-destructive">{errors.bio}</p>}
			</div>

			<div className="space-y-2 text-left col-span-1">
				<Label htmlFor="public-slug">Slug público</Label>
				<Input
					id="public-slug"
					className="w-full"
					placeholder="chef-alejandro"
					value={form.slug}
					onChange={(event) => setField("slug", kebab(event.target.value))}
					onBlur={checkSlug}
					aria-invalid={Boolean(errors.slug)}
				/>
				<div className="flex justify-end">
					<Button type="button" onClick={checkSlug} disabled={!form.slug || checking} variant="outline">
						{checking ? "Comprobando…" : "Comprobar"}
					</Button>
				</div>
				{slugAvailable === true && <p className="text-sm text-emerald-600">Slug disponible</p>}
				{slugAvailable === false && (
					<p className="text-sm text-destructive">{errors.slug || "Este slug ya está en uso"}</p>
				)}
				{slugAvailable === null && errors.slug && (
					<p className="text-sm text-destructive">{errors.slug}</p>
				)}
			</div>

			<div className="w-full flex justify-end col-span-1 lg:col-span-2 pt-4">
				<Button
					type="button"
					onClick={onSave}
					disabled={saving}
					className="w-full sm:w-auto"
				>
					{saving ? "Guardando…" : "Guardar y continuar"}
				</Button>
			</div>
		</section>
	);
}
