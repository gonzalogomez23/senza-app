"use client";

import { useCallback, useEffect, useState } from "react";

export default function MenusStep({ accessToken }: any) {
	const [menus, setMenus] = useState<any[]>([]);
	const [title, setTitle] = useState("Tapas Night");
	const [desc, setDesc] = useState("A full tapas experience for two.");
	const [price, setPrice] = useState(4500);

	const loadMenus = useCallback(async () => {
		const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/professionals/menus`, {
			headers: { Authorization: `Bearer ${accessToken}` },
			cache: "no-store",
		});

		const data = await res.json();
		setMenus(data);
	}, [accessToken]);

	useEffect(() => {
		loadMenus();
	}, [loadMenus]);

	const create = async () => {
		await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/professionals/menus`, {
			method: "POST",
			headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
			body: JSON.stringify({ title, description: desc, priceCents: Number(price) }),
		}).then((r) => {
			if (!r.ok) return r.json().then((e) => Promise.reject(e));
		});
		setTitle("");
		setDesc("");
		setPrice(0);
		await loadMenus();
	};

	const next = () => {
		window.location.href = "/professionals/profile-builder?step=3";
	};

	return (
		<section className="space-y-6">
			<div className="rounded border p-4">
				<h3 className="font-medium mb-3">Create menu</h3>
				<div className="grid gap-3">
					<input
						className="rounded border p-2"
						placeholder="Title"
						value={title}
						onChange={(e) => setTitle(e.target.value)}
					/>
					<textarea
						className="rounded border p-2"
						rows={3}
						placeholder="Description"
						value={desc}
						onChange={(e) => setDesc(e.target.value)}
					/>
					<input
						className="rounded border p-2"
						type="number"
						placeholder="Price (cents)"
						value={price}
						onChange={(e) => setPrice(Number(e.target.value))}
					/>
				</div>
				<button
					type="button"
					onClick={create}
					className="mt-3 rounded bg-black px-4 py-2 text-white"
				>
					Add menu
				</button>
			</div>

			<div className="grid gap-3">
				{menus.map((m) => (
					<div key={m.id} className="rounded border p-3">
						<div className="font-medium">
							{m.title} — €{(m.priceCents / 100).toFixed(2)}
						</div>
						<div className="text-sm opacity-75">{m.description}</div>
					</div>
				))}
			</div>

			<div className="flex justify-end">
				<button type="button" onClick={next} className="rounded bg-black px-4 py-2 text-white">
					Continue
				</button>
			</div>
		</section>
	);
}
