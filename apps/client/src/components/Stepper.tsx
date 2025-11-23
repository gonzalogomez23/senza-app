"use client";

import { useSearchParams } from "next/navigation";
import { cn } from "@ui/lib/utils";

import { PROFILE_STEPS, TOTAL_STEPS, clampStep } from "../app/professionals/profile-builder/_utils/steps";
import { Eye } from "lucide-react";

export function Stepper() {
	const params = useSearchParams();
	const current = clampStep(Number(params.get("step") ?? 0));

	const progress = ((current + 1) / TOTAL_STEPS) * 100;

	return (
			<ol className="flex flex-wrap justify-center items-center lg:gap-6">
				{PROFILE_STEPS.map((label, index) => {
					const isCurrent = index === current;
					const isCompleted = index < current;

					return (
						<li key={label}>
							<div
								className={cn(
									"group relative inline-flex items-center gap-2 p-3 text-sm font-medium transition-colors",
									"border-b-2 border-transparent",
									"rounded-t-lg",
									"cursor-default",
									isCurrent
										? "text-primary z-10"
										: isCompleted
											? "text-foreground"
											: "text-muted-foreground opacity-60",
								)}
							>
								<span
									className={cn(
										"inline-flex h-6 w-6 items-center justify-center rounded-md font-semibold transition-colors",
										isCurrent
											? "bg-primary text-white"
											: isCompleted
												? "bg-primary/20 text-primary"
												: "bg-primary/10 text-primary",
									)}
								>
									{index !== PROFILE_STEPS.length - 1 ? index + 1 : <Eye className="w-4 h-4" />}
								</span>
								<span className="hidden sm:inline">{label}</span>
							</div>
						</li>
					);
				})}
			</ol>
	);
}
