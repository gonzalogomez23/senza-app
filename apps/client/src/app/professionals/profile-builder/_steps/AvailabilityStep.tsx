"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { nextStep, toStepNumber } from "../_utils/steps";
import { AvailabilityCalendar } from "../../../../components/AvailabilityCalendar";
import { useToast } from "../../../../components/ToastProvider";
import { normalizeApiError } from "../../../../lib/apiError";

type AvRow = { date: string; isAvailable: boolean; notes?: string | null };

type Props = {
	accessToken: string;
	profile: any;
};

const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001") + "/api";

const isoUTC = (d: Date) =>
	new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()))
		.toISOString()
		.slice(0, 10);

function monthBounds(year: number, month: number) {
	const first = new Date(Date.UTC(year, month, 1));
	const last = new Date(Date.UTC(year, month + 1, 0));
	return { first, last };
}

export default function AvailabilityStep({ accessToken }: Props) {
	const router = useRouter();
	const params = useSearchParams();
	const step = toStepNumber(params.get("step"));
	const now = useMemo(() => new Date(), []);
	const [year, setYear] = useState(now.getUTCFullYear());
	const [month, setMonth] = useState(now.getUTCMonth());

	const { show } = useToast();

	const { first, last } = useMemo(() => monthBounds(year, month), [year, month]);

	const [available, setAvailable] = useState<Set<string>>(new Set());
	const [loading, setLoading] = useState(true);
	const [err, setErr] = useState<string | null>(null);

	const load = useCallback(async () => {
		setLoading(true);
		setErr(null);
		const from = isoUTC(first);
		const to = isoUTC(last);
		try {
			const res = await fetch(`${API_BASE}/professionals/availability?from=${from}&to=${to}`, {
				headers: { Authorization: `Bearer ${accessToken}` },
				cache: "no-store",
			});
			if (!res.ok) {
				const p = await res.json().catch(() => ({}));
				throw new Error(p?.message || "Failed to load availability");
			}
			const rows: AvRow[] = await res.json();
			setAvailable(new Set(rows.filter((r) => r.isAvailable).map((r) => r.date.slice(0, 10))));
		} catch (e: any) {
			setErr(e?.message || "Failed to load availability");
			setAvailable(new Set());
			show({ variant: "error", title: "Availability", message: normalizeApiError(e) });
		} finally {
			setLoading(false);
		}
	}, [accessToken, first, last, show]);

	useEffect(() => {
		load();
	}, [load]);

	const onToggle = useCallback(
		(iso: string) => {
			setAvailable((prev) => {
				const next = new Set(prev);
				const on = next.has(iso);
				if (on) next.delete(iso);
				else next.add(iso);

				(async () => {
					const res = await fetch(`${API_BASE}/professionals/availability`, {
						method: "POST",
						headers: {
							Authorization: `Bearer ${accessToken}`,
							"Content-Type": "application/json",
						},
						body: JSON.stringify({ date: iso, isAvailable: !on }),
					});
					if (!res.ok) {
						setAvailable((curr) => {
							const rb = new Set(curr);
							if (on) rb.add(iso);
							else rb.delete(iso);
							return rb;
						});
						show({ variant: "error", message: "Could not update that day." });
					}
				})();

				return next;
			});
		},
		[accessToken, show],
	);

	const prevMonth = useCallback(() => {
		setErr(null);
		setLoading(true);
		setMonth((m) => {
			const nm = m - 1;
			if (nm < 0) {
				setYear((y) => y - 1);
				return 11;
			}
			return nm;
		});
	}, []);

	const nextMonth = useCallback(() => {
		setErr(null);
		setLoading(true);
		setMonth((m) => {
			const nm = m + 1;
			if (nm > 11) {
				setYear((y) => y + 1);
				return 0;
			}
			return nm;
		});
	}, []);

	const goNext = useCallback(() => {
		router.push(`/professionals/profile-builder?step=${nextStep(step)}`);
	}, [router, step]);

	return (
		<section className="space-y-4">
			{err && (
				<div className="rounded border border-red-300 bg-red-50 p-2 text-sm text-red-700">
					{err}
				</div>
			)}

			<div className="flex items-center justify-between">
				<button type="button" className="rounded border px-3 py-1 text-sm" onClick={prevMonth}>
					&larr; Prev
				</button>
				<div className="text-sm font-medium">
					{new Date(Date.UTC(year, month, 1)).toLocaleString(undefined, {
						month: "long",
						year: "numeric",
						timeZone: "UTC",
					})}
				</div>
				<button type="button" className="rounded border px-3 py-1 text-sm" onClick={nextMonth}>
					Next &rarr;
				</button>
			</div>
			<AvailabilityCalendar month={month} year={year} selected={available} onToggle={onToggle} />
			<div className="flex justify-end">
				<button
					type="button"
					onClick={goNext}
					className="rounded bg-black px-4 py-2 text-white"
					disabled={loading}
				>
					Continue
				</button>
			</div>
		</section>
	);
}
