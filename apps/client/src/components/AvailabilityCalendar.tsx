"use client";

import { useMemo } from "react";

export function AvailabilityCalendar({
	month,
	year,
	selected,
	onToggle,
}: {
	month: number;
	year: number;
	selected: Set<string>;
	onToggle: (iso: string) => void;
}) {
	const days = useMemo(() => {
		const first = new Date(Date.UTC(year, month, 1));
		const last = new Date(Date.UTC(year, month + 1, 0));
		const arr: Date[] = [];
		for (let d = first; d <= last; d = new Date(d.getTime() + 86400000)) arr.push(new Date(d));
		return arr;
	}, [month, year]);

	const fmt = (d: Date) => d.toISOString().slice(0, 10);

	return (
		<div className="grid grid-cols-7 gap-2">
			{days.map((d) => {
				const k = fmt(d);
				const on = selected.has(k);
				return (
					<button
						type="button"
						key={k}
						onClick={() => onToggle(k)}
						className={`aspect-square rounded border text-sm ${on ? "bg-black text-white" : ""}`}
					>
						{d.getUTCDate()}
					</button>
				);
			})}
		</div>
	);
}
