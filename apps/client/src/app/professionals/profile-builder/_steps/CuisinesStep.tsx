"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { nextStep, toStepNumber } from "../_utils/steps";
import { useToast } from "../../../../components/ToastProvider";
import { normalizeApiError } from "../../../../lib/apiError";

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
				throw new Error(payload?.message || "Failed to load cuisines");
			}
			const data: Cuisine[] = await res.json();
			setAll(data);
		} catch (e: any) {
			setError(e?.message || "Failed to load cuisines");
			show({ variant: "error", title: "Load cuisines failed", message: normalizeApiError(e) });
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
			setError("Please choose at least one cuisine.");
			show({ variant: "warning", message: "Please choose at least one cuisine." });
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
				throw new Error(payload?.message || "Failed to save cuisines");
			}
			show({ variant: "success", message: "Cuisines saved" });
			const next = nextStep(step);
			router.push(`/professionals/profile-builder?step=${next}`);
		} catch (e: any) {
			setError(e?.message || "Failed to save cuisines");
			show({ variant: "error", title: "Save cuisines failed", message: normalizeApiError(e) });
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
		<section className="space-y-5">
			{error && (
				<div className="rounded border border-red-300 bg-red-50 p-2 text-sm text-red-700">
					{error}
				</div>
			)}

			<div className="flex items-center justify-between">
				<div className="text-sm opacity-70">
					{loading ? "Loading cuisines…" : `${all.length} cuisines · ${selected.length} selected`}
				</div>
				<div className="flex gap-2">
					<button
						type="button"
						onClick={selectAll}
						className="rounded border px-3 py-1 text-sm"
						disabled={loading || all.length === 0}
					>
						Select all
					</button>
					<button
						type="button"
						onClick={clearAll}
						className="rounded border px-3 py-1 text-sm"
						disabled={loading}
					>
						Clear
					</button>
				</div>
			</div>

			<div className="grid grid-cols-2 md:grid-cols-3 gap-2">
				{!loading &&
					all.map((c) => {
						const on = selected.includes(c.slug);
						return (
							<button
								key={c.slug}
								type="button"
								onClick={() => toggle(c.slug)}
								className={`truncate rounded-full border px-3 py-2 text-left text-sm transition ${
									on ? "bg-black text-white" : "hover:bg-muted"
								}`}
								aria-pressed={on}
							>
								{c.label}
							</button>
						);
					})}
				{loading && <div className="col-span-full text-sm opacity-70">Loading…</div>}
			</div>

			<div className="flex justify-end">
				<button
					type="button"
					onClick={save}
					disabled={saving || loading}
					className="rounded bg-black px-4 py-2 text-white disabled:opacity-60"
				>
					{saving ? "Saving…" : "Save & Continue"}
				</button>
			</div>
		</section>
	);
}
