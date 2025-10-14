"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { menuImagePath } from "../../../../lib/storagePaths";
import { uploadImage } from "../../../../lib/upload";
import { nextStep, toStepNumber } from "../_utils/steps";
import { supabase } from "../../../../lib/supabase/client";
import { useToast } from "../../../../components/ToastProvider";
import { normalizeApiError } from "../../../../lib/apiError";

type Menu = {
	id: string;
	title: string;
	description: string;
	priceCents: number;
	imageUrl?: string | null;
	isActive?: boolean;
};

type Props = {
	accessToken: string;
	profile: any;
};

export default function MenusStep({ accessToken }: Props) {
	const router = useRouter();
	const params = useSearchParams();
	const step = toStepNumber(params.get("step"));

	const { show } = useToast();

	const API = useMemo(
		() => (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001") + "/api",
		[],
	);

	const [uid, setUid] = useState<string | null>(null);

	useEffect(() => {
		let mounted = true;
		supabase.auth.getUser().then(({ data }) => {
			if (!mounted) return;
			setUid(data.user?.id ?? null);
		});
		return () => {
			mounted = false;
		};
	}, []);

	const [menus, setMenus] = useState<Menu[]>([]);
	const [loading, setLoading] = useState(true);
	const [err, setErr] = useState<string | null>(null);
	const [title, setTitle] = useState("");
	const [desc, setDesc] = useState("");
	const [price, setPrice] = useState<string>(""); // euros string, convert to cents
	const [newImg, setNewImg] = useState<File | null>(null);
	const [saving, setSaving] = useState(false);
	const [editing, setEditing] = useState<Menu | null>(null);
	const [editImg, setEditImg] = useState<File | null>(null);
	const [updating, setUpdating] = useState(false);

	const loadMenus = useCallback(async () => {
		setLoading(true);
		setErr(null);
		try {
			const res = await fetch(`${API}/professionals/menus`, {
				headers: { Authorization: `Bearer ${accessToken}` },
				cache: "no-store",
			});
			if (!res.ok) {
				const payload = await res.json().catch(() => ({}));
				throw new Error(payload?.message || "Failed to load menus");
			}
			const data: Menu[] = await res.json();
			setMenus(data);
		} catch (e: any) {
			setErr(e?.message || "Failed to load menus");
		} finally {
			setLoading(false);
		}
	}, [API, accessToken]);

	useEffect(() => {
		loadMenus();
	}, [loadMenus]);

	const eurosToCents = useCallback((v: string) => {
		const n = Number(v.replace(",", "."));
		if (!Number.isFinite(n) || n < 0) return 0;
		return Math.round(n * 100);
	}, []);

	const centsToEuros = useCallback((c: number) => (c / 100).toFixed(2), []);

	const onPickNewImg = useCallback((file?: File | null) => {
		setNewImg(file ?? null);
	}, []);

	const onPickEditImg = useCallback((file?: File | null) => {
		setEditImg(file ?? null);
	}, []);

	const createMenu = useCallback(async () => {
		setErr(null);
		if (!title || title.trim().length < 3) return setErr("Title must be at least 3 characters.");
		if (!desc || desc.trim().length < 10)
			return setErr("Description must be at least 10 characters.");
		const priceCents = eurosToCents(price);
		if (priceCents < 100 || priceCents > 1000000) {
			return setErr("Price must be between €1.00 and €10,000.00");
		}
		setSaving(true);
		try {
			const res = await fetch(`${API}/professionals/menus`, {
				method: "POST",
				headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
				body: JSON.stringify({ title, description: desc, priceCents }),
			});
			if (!res.ok) {
				const payload = await res.json().catch(() => ({}));
				throw new Error(payload?.message || "Failed to create menu");
			}
			const created: Menu = await res.json();

			if (uid && newImg) {
				const imgKey = menuImagePath(uid);
				const storageUrl = await uploadImage(newImg, imgKey);
				const p = await fetch(`${API}/professionals/menus/${created.id}`, {
					method: "PATCH",
					headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
					body: JSON.stringify({ imageUrl: `storage://dev-assets/${storageUrl.key}` }),
				});
				if (!p.ok) {
					const payload = await p.json().catch(() => ({}));
					throw new Error(payload?.message || "Failed to attach image");
				}
			}

			setTitle("");
			setDesc("");
			setPrice("");
			setNewImg(null);

			show({ variant: "success", message: "Menu created" });
			await loadMenus();
		} catch (e: any) {
			setErr(e?.message || "Failed to create menu");
			show({ variant: "error", title: "Create menu failed", message: normalizeApiError(e) });
		} finally {
			setSaving(false);
		}
	}, [API, accessToken, desc, eurosToCents, loadMenus, newImg, price, title, uid, show]);

	const openEdit = useCallback((m: Menu) => {
		setEditing(m);
		setEditImg(null);
	}, []);

	const updateMenu = useCallback(async () => {
		if (!editing) return;
		setUpdating(true);
		setErr(null);
		try {
			let body: Record<string, any> = {
				title: editing.title,
				description: editing.description,
				priceCents: editing.priceCents,
				isActive: editing.isActive ?? true,
			};

			if (uid && editImg) {
				const imgKey = menuImagePath(uid);
				const storageUrl = await uploadImage(editImg, imgKey);
				body.imageUrl = `storage://dev-assets/${storageUrl.key}`;
			}

			const res = await fetch(`${API}/professionals/menus/${editing.id}`, {
				method: "PATCH",
				headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
				body: JSON.stringify(body),
			});
			if (!res.ok) {
				const payload = await res.json().catch(() => ({}));
				throw new Error(payload?.message || "Failed to update menu");
			}
			setEditing(null);
			setEditImg(null);
			show({ variant: "success", message: "Menu updated" });
			await loadMenus();
		} catch (e: any) {
			setErr(e?.message || "Failed to update menu");
			show({ variant: "error", title: "Update menu failed", message: normalizeApiError(e) });
		} finally {
			setUpdating(false);
		}
	}, [API, accessToken, editImg, editing, loadMenus, uid, show]);

	const deleteMenu = useCallback(
		async (id: string) => {
			setErr(null);
			const ok = confirm("Delete this menu? This action cannot be undone.");
			if (!ok) return;
			try {
				const res = await fetch(`${API}/professionals/menus/${id}`, {
					method: "DELETE",
					headers: { Authorization: `Bearer ${accessToken}` },
				});
				if (!res.ok) {
					const payload = await res.json().catch(() => ({}));
					throw new Error(payload?.message || "Failed to delete menu");
				}
				show({ variant: "success", message: "Menu deleted" });
				await loadMenus();
			} catch (e: any) {
				setErr(e?.message || "Failed to delete menu");
				show({ variant: "error", title: "Delete menu failed", message: normalizeApiError(e) });
			}
		},
		[API, accessToken, loadMenus, show],
	);

	const goNext = useCallback(() => {
		const n = nextStep(step);
		router.push(`/professionals/profile-builder?step=${n}`);
	}, [router, step]);

	return (
		<section className="space-y-8">
			{err && (
				<div className="rounded border border-red-300 bg-red-50 p-2 text-sm text-red-700">
					{err}
				</div>
			)}
			<div className="rounded border p-4">
				<h3 className="mb-3 text-lg font-medium">Create a menu</h3>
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
					<div className="flex items-center gap-2">
						<span className="text-sm opacity-70">€</span>
						<input
							className="rounded border p-2"
							placeholder="0.00"
							value={price}
							onChange={(e) => setPrice(e.target.value)}
						/>
					</div>
					<div className="flex items-center gap-3">
						<input
							type="file"
							accept="image/*"
							onChange={(e) => onPickNewImg(e.target.files?.[0] || null)}
						/>
						{newImg && <span className="text-xs opacity-70">{newImg.name}</span>}
					</div>
					<div className="flex justify-end">
						<button
							type="button"
							onClick={createMenu}
							disabled={saving}
							className="rounded bg-black px-4 py-2 text-white disabled:opacity-60"
						>
							{saving ? "Saving…" : "Add menu"}
						</button>
					</div>
				</div>
			</div>
			<div className="space-y-3">
				<h3 className="text-lg font-medium">Your menus</h3>
				{loading && <div className="text-sm opacity-70">Loading menus…</div>}
				{!loading && menus.length === 0 && (
					<div className="text-sm opacity-70">No menus yet. Create your first one above.</div>
				)}
				{!loading &&
					menus.map((m) => (
						<div key={m.id} className="flex items-start justify-between gap-4 rounded border p-3">
							<div className="flex-1">
								<div className="font-medium">
									{m.title} — €{centsToEuros(m.priceCents)}
								</div>
								<div className="text-sm opacity-75">{m.description}</div>
								{m.imageUrl && (
									<img
										src={m.imageUrl}
										alt={m.title}
										className="mt-2 h-28 w-full max-w-sm rounded object-cover"
									/>
								)}
							</div>
							<div className="flex shrink-0 gap-2">
								<button
									type="button"
									className="rounded border px-3 py-1 text-sm"
									onClick={() => openEdit(m)}
								>
									Edit
								</button>
								<button
									type="button"
									className="rounded border px-3 py-1 text-sm"
									onClick={() => deleteMenu(m.id)}
								>
									Delete
								</button>
							</div>
						</div>
					))}
			</div>
			{editing && (
				<div className="rounded border p-4">
					<h4 className="mb-3 font-medium">Edit menu</h4>
					<div className="grid gap-3">
						<input
							className="rounded border p-2"
							value={editing.title}
							onChange={(e) => setEditing({ ...editing, title: e.target.value })}
						/>
						<textarea
							className="rounded border p-2"
							rows={3}
							value={editing.description}
							onChange={(e) => setEditing({ ...editing, description: e.target.value })}
						/>
						<div className="flex items-center gap-2">
							<span className="text-sm opacity-70">€</span>
							<input
								className="rounded border p-2"
								value={centsToEuros(editing.priceCents)}
								onChange={(e) => {
									const c = eurosToCents(e.target.value);
									setEditing({ ...editing, priceCents: c });
								}}
							/>
						</div>
						<div className="flex items-center gap-3">
							<input
								type="file"
								accept="image/*"
								onChange={(e) => onPickEditImg(e.target.files?.[0] || null)}
							/>
							{editImg && <span className="text-xs opacity-70">{editImg.name}</span>}
						</div>
						<div className="flex justify-end gap-2">
							<button
								type="button"
								className="rounded border px-3 py-2"
								onClick={() => {
									setEditing(null);
									setEditImg(null);
								}}
							>
								Cancel
							</button>
							<button
								type="button"
								className="rounded bg-black px-4 py-2 text-white disabled:opacity-60"
								onClick={updateMenu}
								disabled={updating}
							>
								{updating ? "Saving…" : "Save changes"}
							</button>
						</div>
					</div>
				</div>
			)}
			<div className="flex justify-end">
				<button type="button" onClick={goNext} className="rounded bg-black px-4 py-2 text-white">
					Continue
				</button>
			</div>
		</section>
	);
}
