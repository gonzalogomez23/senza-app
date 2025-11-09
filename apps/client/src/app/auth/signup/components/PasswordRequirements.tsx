"use client";

import { evaluatePassword } from "../utils/passwordValidation";
import { CheckIcon, XIcon } from "lucide-react";

type PasswordRequirementsProps = {
	password: string;
};

export default function PasswordRequirements({ password }: PasswordRequirementsProps) {
	const requirements = evaluatePassword(password);

	return (
		<div className="mt-3 r ounded-lg border border-border rounded-xl p-3">
			<p className="mb-2 text-xs text-muted-foreground">Tu contraseña debe incluir, al menos...</p>
			<ul className="space-y-2 text-sm">
				{requirements.map((requirement) => (
					<li key={requirement.id} className="flex items-center gap-2">
						{requirement.isValid ?
							<CheckIcon strokeWidth={3} className="size-4 text-green-600 border-2 border-green-600 rounded-full p-[1px]" />
						:
							<XIcon strokeWidth={3} className="size-4 text-muted-foreground border-2 border-muted-foreground rounded-full p-[1px]" />
						}
						<span className={requirement.isValid ? "text-foreground" : "text-muted-foreground"}>{requirement.label}</span>
					</li>
				))}
			</ul>
		</div>
	);
}

