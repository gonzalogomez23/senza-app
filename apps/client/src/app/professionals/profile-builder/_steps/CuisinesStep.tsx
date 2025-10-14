"use client";

import { useEffect, useState } from "react";

export default function CuisinesStep({ accessToken, profile }: any) {
	const [all, setAll] = useState<{ slug: string; label: string }[]>([]);
	const [selected, setSelected] = useState<string[]>(
		profile?.cuisines?.map((c: any) => c.cuisine.slug) ?? [],
	);

	useEffect(() => {
		fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/professionals/cuisines`, {
			headers: { Authorization: `Bearer ${accessToken}` },
		})
			.then((r) => r.json())
			.then(setAll);
	}, [accessToken]);

	const toggle = (slug: string) =>
		setSelected((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));

	const save = async () => {
		await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/professionals/cuisines`, {
			method: "POST",
			headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
			body: JSON.stringify({ cuisineSlugs: selected }),
		}).then((r) => {
			if (!r.ok) return r.json().then((e) => Promise.reject(e));
		});
		window.location.href = "/professionals/profile-builder?step=2";
	};

	return (
		<section>
			<div className="grid grid-cols-2 md:grid-cols-3 gap-3">
				{all.map((c) => (
					<button
						type="button"
						key={c.slug}
						onClick={() => toggle(c.slug)}
						className={`rounded border px-3 py-2 text-left ${selected.includes(c.slug) ? "bg-black text-white" : ""}`}
					>
						{c.label}
					</button>
				))}
			</div>
			<button type="button" onClick={save} className="mt-4 rounded bg-black px-4 py-2 text-white">
				Save & Continue
			</button>
		</section>
	);
}
