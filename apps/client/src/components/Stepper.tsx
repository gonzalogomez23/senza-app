"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { clampStep, PROFILE_STEPS } from "../app/professionals/profile-builder/_utils/steps";

export function Stepper() {
	const params = useSearchParams();
	const current = clampStep(Number(params.get("step") ?? 0));

	return (
		<ol className="flex flex-wrap gap-2 text-sm">
			{PROFILE_STEPS.map((label, i) => {
				const active = i <= current;
				const href = `/professionals/profile-builder?step=${i}`;
				return (
					<li key={label}>
						<Link
							href={href}
							className={`rounded-full px-3 py-1 border transition ${
								active ? "bg-black text-white" : "hover:bg-muted"
							}`}
						>
							{i + 1}. {label}
						</Link>
					</li>
				);
			})}
		</ol>
	);
}
