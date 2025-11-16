"use client";

import { useSearchParams } from "next/navigation";
import { cn } from "@ui/lib/utils";

import { PROFILE_STEPS, TOTAL_STEPS, clampStep } from "../app/professionals/profile-builder/_utils/steps";

export function Stepper() {
	const params = useSearchParams();
	const current = clampStep(Number(params.get("step") ?? 0));

	const progress = ((current + 1) / TOTAL_STEPS) * 100;

	return (
			<ol className="flex flex-wrap justify-start gap-0 -mb-px">
				{PROFILE_STEPS.map((label, index) => {
					const isCurrent = index === current;
					const isCompleted = index < current;

					return (
						<li key={label}>
							<div
								className={cn(
									"group relative inline-flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors",
									"border-b-2 border-transparent",
									"rounded-t-lg",
									"cursor-default",
									isCurrent
										? "bg-white text-foreground z-10"
										: isCompleted
											? "text-primary"
											: "text-muted-foreground opacity-60",
								)}
							>
								<span
									className={cn(
										"inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold transition-colors",
										isCurrent
											? "bg-primary text-white"
											: isCompleted
												? "bg-primary/20 text-primary"
												: "bg-primary/10 text-primary",
									)}
								>
									{index + 1}
								</span>
								<span className="hidden sm:inline">{label}</span>
							</div>
						</li>
					);
				})}
			</ol>
	);
}
