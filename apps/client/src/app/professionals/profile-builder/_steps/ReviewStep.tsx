"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "../../../../components/ToastProvider";
import { normalizeApiError } from "../../../../lib/apiError";

type Props = {
	accessToken: string;
	profile: any;
};

const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001") + "/api";

export default function ReviewStep({ accessToken, profile }: Props) {
	const router = useRouter();
	const [publishing, setPublishing] = useState(false);
	const [err, setErr] = useState<string | null>(null);
	const [success, setSuccess] = useState(false);

	const { show } = useToast();

	const publish = useCallback(async () => {
		setErr(null);
		setPublishing(true);
		setSuccess(false);
		try {
			const res = await fetch(`${API_BASE}/professionals/profile/publish`, {
				method: "POST",
				headers: { Authorization: `Bearer ${accessToken}` },
			});
			if (!res.ok) {
				const payload = await res.json().catch(() => ({}));
				throw new Error(payload?.message || "Failed to publish");
			}
			setSuccess(true);
			show({ variant: "success", message: "Profile submitted for review" });
		} catch (e: any) {
			setErr(e?.message || "Failed to publish profile");
			show({ variant: "error", title: "Publish failed", message: normalizeApiError(e) });
		} finally {
			setPublishing(false);
		}
	}, [accessToken, show]);

	const editStep = useCallback(
		(n: number) => {
			router.push(`/professionals/profile-builder?step=${n}`);
		},
		[router],
	);

	const missing = [
		!profile.photoUrl && "Profile photo",
		!profile.introVideoUrl && "Intro video",
		!profile.cuisines?.length && "Cuisines",
		!profile.menus?.length && "Menus",
	].filter(Boolean) as string[];

	return (
		<section className="space-y-6">
			<h2 className="text-xl font-semibold">Review your profile</h2>
			<p className="text-sm text-muted-foreground">
				Check your information before submitting for verification. You can still edit any section.
			</p>
			{err && (
				<div className="rounded border border-red-300 bg-red-50 p-2 text-sm text-red-700">
					{err}
				</div>
			)}
			{success && (
				<div className="rounded border border-green-300 bg-green-50 p-2 text-sm text-green-700">
					Your profile has been submitted for review. An admin will verify it soon!
				</div>
			)}
			<div className="grid gap-2">
				<div className="flex items-center justify-between">
					<h3 className="font-medium">Profile photo</h3>
					<button type="button" className="text-sm underline" onClick={() => editStep(1)}>
						Edit
					</button>
				</div>
				{profile.photoUrl ? (
					<img
						src={profile.photoUrl}
						alt="profile"
						className="h-24 w-24 rounded-full object-cover"
					/>
				) : (
					<div className="text-sm text-red-600">Missing</div>
				)}
			</div>
			<div className="grid gap-2">
				<div className="flex items-center justify-between">
					<h3 className="font-medium">Intro video</h3>
					<button type="button" className="text-sm underline" onClick={() => editStep(1)}>
						Edit
					</button>
				</div>
				{profile.introVideoUrl ? (
					<video
						controls
						poster={profile.videoThumbUrl || undefined}
						className="aspect-video w-full max-w-md rounded-lg border"
						src={profile.introVideoUrl}
					/>
				) : (
					<div className="text-sm text-red-600">Missing</div>
				)}
			</div>
			<div className="grid gap-2">
				<div className="flex items-center justify-between">
					<h3 className="font-medium">Cuisines</h3>
					<button type="button" className="text-sm underline" onClick={() => editStep(2)}>
						Edit
					</button>
				</div>
				{profile.cuisines?.length ? (
					<div className="flex flex-wrap gap-2">
						{profile.cuisines.map((c: any) => (
							<span
								key={c.slug || c.cuisine?.slug}
								className="rounded-full border px-3 py-1 text-sm"
							>
								{c.label || c.cuisine?.label}
							</span>
						))}
					</div>
				) : (
					<div className="text-sm text-red-600">No cuisines selected</div>
				)}
			</div>
			<div className="grid gap-2">
				<div className="flex items-center justify-between">
					<h3 className="font-medium">Menus</h3>
					<button type="button" className="text-sm underline" onClick={() => editStep(3)}>
						Edit
					</button>
				</div>
				{profile.menus?.length ? (
					<ul className="space-y-1">
						{profile.menus.map((m: any) => (
							<li key={m.id} className="text-sm">
								<span className="font-medium">{m.title}</span> — €{(m.priceCents / 100).toFixed(2)}
							</li>
						))}
					</ul>
				) : (
					<div className="text-sm text-red-600">No menus created</div>
				)}
			</div>
			<div className="grid gap-2">
				<div className="flex items-center justify-between">
					<h3 className="font-medium">Availability</h3>
					<button type="button" className="text-sm underline" onClick={() => editStep(4)}>
						Edit
					</button>
				</div>
				<p className="text-sm text-muted-foreground">
					Availability calendar configured manually. (Open editor to adjust specific days.)
				</p>
			</div>
			{missing.length > 0 && (
				<div className="rounded border border-yellow-300 bg-yellow-50 p-2 text-sm text-yellow-700">
					Missing required fields: {missing.join(", ")}
				</div>
			)}
			<div className="flex justify-end">
				<button
					type="button"
					onClick={publish}
					disabled={publishing || missing.length > 0}
					className="rounded bg-black px-4 py-2 text-white disabled:opacity-60"
				>
					{publishing ? "Publishing…" : "Publish profile"}
				</button>
			</div>
		</section>
	);
}
