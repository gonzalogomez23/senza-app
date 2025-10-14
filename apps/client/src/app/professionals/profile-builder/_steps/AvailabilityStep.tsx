"use client";

import { useCallback, useEffect, useState } from "react";
import { AvailabilityCalendar } from "../../../../components/AvailabilityCalendar";

export default function AvailabilityStep({ accessToken }: any) {
	const now = new Date();
	const month = now.getUTCMonth();
	const year = now.getUTCFullYear();
	const [available, setAvailable] = useState<Set<string>>(new Set());

	const loadAvailability = useCallback(async () => {
		const from = new Date(Date.UTC(year, month, 1)).toISOString().slice(0, 10);
		const to = new Date(Date.UTC(year, month + 1, 0)).toISOString().slice(0, 10);

		const res = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/api/professionals/availability?from=${from}&to=${to}`,
			{ headers: { Authorization: `Bearer ${accessToken}` }, cache: "no-store" },
		);
		const rows = await res.json();
		setAvailable(
			new Set(rows.filter((r: any) => r.isAvailable).map((r: any) => r.date.slice(0, 10))),
		);
	}, [accessToken, month, year]);

	useEffect(() => {
		loadAvailability();
	}, [loadAvailability]);

	const toggle = useCallback(
		async (iso: string) => {
			setAvailable((prev) => {
				const next = new Set(prev);
				const on = next.has(iso);
				if (on) next.delete(iso);
				else next.add(iso);

				fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/professionals/availability`, {
					method: "POST",
					headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
					body: JSON.stringify({ date: iso, isAvailable: !on }),
				}).catch(() => {});

				return next;
			});
		},
		[accessToken],
	);

	const nextStep = () => {
		window.location.href = "/professionals/profile-builder?step=4";
	};

	return (
		<section className="space-y-4">
			<AvailabilityCalendar month={month} year={year} selected={available} onToggle={toggle} />
			<div className="flex justify-end">
				<button type="button" onClick={nextStep} className="rounded bg-black px-4 py-2 text-white">
					Continue
				</button>
			</div>
		</section>
	);
}
