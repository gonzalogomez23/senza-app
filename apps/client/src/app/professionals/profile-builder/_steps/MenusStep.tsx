"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Input, Label, Textarea } from "@ui/components";
import { menuImagePath } from "@client/lib/storagePaths";
import { uploadImage } from "@client/lib/upload";
import { nextStep, toStepNumber } from "../_utils/steps";
import { supabase } from "@client/lib/supabase/client";
import { useToast } from "@client/components/ToastProvider";
import { normalizeApiError } from "@client/lib/apiError";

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
			const ok = confirm("¿Eliminar este menú? Esta acción no se puede deshacer.");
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
				<div className="rounded-xl border border-destructive/20 bg-destructive/10 px-5 py-3 text-sm text-destructive">
					{err}
				</div>
			)}

			<div className="rounded-2xl border border-border/60 bg-white/80 p-6 shadow-xs">
				<div className="space-y-1 text-left">
					<h3 className="text-lg font-semibold text-foreground">Crea un menú</h3>
					<p className="text-sm text-muted-foreground">
						Describe una propuesta atractiva para tus comensales. Podrás editarla en cualquier momento.
					</p>
				</div>
				<div className="mt-6 grid gap-5 text-left">
					<div className="space-y-2">
						<Label htmlFor="menu-title">Título</Label>
						<Input
							id="menu-title"
							placeholder="Ej. Cena degustación mediterránea"
							value={title}
							onChange={(event) => setTitle(event.target.value)}
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="menu-description">Descripción</Label>
						<Textarea
							id="menu-description"
							rows={4}
							placeholder="Resume los platos y la experiencia que ofreces."
							value={desc}
							onChange={(event) => setDesc(event.target.value)}
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="menu-price">Precio por persona (€)</Label>
						<div className="relative">
							<span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
								€
							</span>
							<Input
								id="menu-price"
								className="pl-8"
								placeholder="0.00"
								value={price}
								onChange={(event) => setPrice(event.target.value)}
								inputMode="decimal"
							/>
						</div>
					</div>

					<div className="space-y-2">
						<Label htmlFor="menu-image">Imagen del menú (opcional)</Label>
						<Input
							id="menu-image"
							type="file"
							accept="image/*"
							onChange={(event) => onPickNewImg(event.target.files?.[0] || null)}
						/>
						{newImg && <span className="text-sm text-muted-foreground">{newImg.name}</span>}
					</div>

					<div className="flex justify-end">
						<Button type="button" onClick={createMenu} disabled={saving}>
							{saving ? "Guardando menú…" : "Añadir menú"}
						</Button>
					</div>
				</div>
			</div>

			<div className="space-y-4">
				<div className="flex items-center justify-between text-left">
					<h3 className="text-lg font-semibold text-foreground">Tus menús</h3>
					{loading && <span className="text-sm text-muted-foreground">Cargando…</span>}
				</div>
				{!loading && menus.length === 0 && (
					<div className="rounded-xl border border-dashed border-muted-foreground/40 bg-muted/30 px-5 py-4 text-sm text-muted-foreground">
						Todavía no has creado menús. Añade el primero con el formulario superior.
					</div>
				)}

				{!loading &&
					menus.map((menu) => (
						<div
							key={menu.id}
							className="flex flex-col gap-4 rounded-2xl border border-border/60 bg-white/80 p-5 shadow-xs md:flex-row md:items-start md:justify-between"
						>
							<div className="flex-1 space-y-2 text-left">
								<div className="text-base font-semibold text-foreground">
									{menu.title} · €{centsToEuros(menu.priceCents)}
								</div>
								<p className="text-sm text-muted-foreground">{menu.description}</p>
								{menu.imageUrl && (
									<img
										src={menu.imageUrl}
										alt={menu.title}
										className="h-32 w-full max-w-sm rounded-xl object-cover"
									/>
								)}
							</div>
							<div className="flex flex-wrap gap-2 self-end md:self-center">
								<Button type="button" variant="outline" onClick={() => openEdit(menu)}>
									Editar
								</Button>
								<Button type="button" variant="ghost" onClick={() => deleteMenu(menu.id)}>
									Eliminar
								</Button>
							</div>
						</div>
					))}
			</div>

			{editing && (
				<div className="rounded-2xl border border-border/60 bg-white/80 p-6 shadow-xs text-left">
					<h4 className="text-lg font-semibold text-foreground">Editar menú</h4>
					<div className="mt-4 grid gap-5">
						<div className="space-y-2">
							<Label htmlFor="edit-title">Título</Label>
							<Input
								id="edit-title"
								value={editing.title}
								onChange={(event) => setEditing({ ...editing, title: event.target.value })}
							/>
						</div>
						<div className="space-y-2">
							<Label htmlFor="edit-description">Descripción</Label>
							<Textarea
								id="edit-description"
								rows={4}
								value={editing.description}
								onChange={(event) =>
									setEditing({ ...editing, description: event.target.value })
								}
							/>
						</div>
						<div className="space-y-2">
							<Label htmlFor="edit-price">Precio por persona (€)</Label>
							<div className="relative">
								<span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
									€
								</span>
								<Input
									id="edit-price"
									className="pl-8"
									value={centsToEuros(editing.priceCents)}
									onChange={(event) => {
										const cents = eurosToCents(event.target.value);
										setEditing({ ...editing, priceCents: cents });
									}}
									inputMode="decimal"
								/>
							</div>
						</div>
						<div className="space-y-2">
							<Label htmlFor="edit-image">Actualizar imagen (opcional)</Label>
							<Input
								id="edit-image"
								type="file"
								accept="image/*"
								onChange={(event) => onPickEditImg(event.target.files?.[0] || null)}
							/>
							{editImg && <span className="text-sm text-muted-foreground">{editImg.name}</span>}
						</div>
						<div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
							<Button
								type="button"
								variant="ghost"
								onClick={() => {
									setEditing(null);
									setEditImg(null);
								}}
							>
								Cancelar
							</Button>
							<Button type="button" onClick={updateMenu} disabled={updating}>
								{updating ? "Guardando cambios…" : "Guardar cambios"}
							</Button>
						</div>
					</div>
				</div>
			)}

			<div className="flex justify-end">
				<Button type="button" onClick={goNext}>
					Continuar
				</Button>
			</div>
		</section>
	);
}
