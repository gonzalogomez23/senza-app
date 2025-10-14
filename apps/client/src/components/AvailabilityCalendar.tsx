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
	const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

	const cells = useMemo(() => {
		const first = new Date(Date.UTC(year, month, 1));
		const last = new Date(Date.UTC(year, month + 1, 0));

		const firstDow = first.getUTCDay();
		const daysInMonth = last.getUTCDate();

		const leads = Array(firstDow).fill(null);

		const dates: (Date | null)[] = Array.from(
			{ length: daysInMonth },
			(_, i) => new Date(Date.UTC(year, month, i + 1)),
		);

		const pad = (leads.length + dates.length) % 7;
		const tails = pad ? Array(7 - pad).fill(null) : [];

		return [...leads, ...dates, ...tails];
	}, [year, month]);

	const fmt = (d: Date) => d.toISOString().slice(0, 10);

	return (
		<div className="space-y-2">
			<div className="grid grid-cols-7 text-center text-xs font-medium text-muted-foreground">
				{weekdays.map((d) => (
					<div key={d} className="py-1">
						{d}
					</div>
				))}
			</div>

			<div className="grid grid-cols-7 gap-1">
				{cells.map((d, i) => {
					if (!d) {
						return <div key={`blank-${i}`} className="aspect-square bg-transparent" />;
					}
					const iso = fmt(d);
					const on = selected.has(iso);
					return (
						<button
							type="button"
							key={iso}
							onClick={() => onToggle(iso)}
							className={`aspect-square rounded border text-sm transition
                ${on ? "bg-black text-white" : "bg-white hover:bg-muted"}
              `}
							aria-pressed={on}
							title={iso}
						>
							{d.getUTCDate()}
						</button>
					);
				})}
			</div>
		</div>
	);
}
