export function Stepper({ step }: { step: number }) {
	const labels = ["Profile", "Cuisines", "Menus", "Availability", "Review"];
	return (
		<ol className="flex gap-2 text-sm">
			{labels.map((l, i) => (
				<li
					key={l}
					className={`rounded-full px-3 py-1 border ${i <= step ? "bg-black text-white" : ""}`}
				>
					{i + 1}. {l}
				</li>
			))}
		</ol>
	);
}
