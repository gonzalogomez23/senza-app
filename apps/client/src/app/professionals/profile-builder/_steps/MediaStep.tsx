"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "../../../../lib/supabase/client";
import { photoPath, thumbPath, videoPath } from "../../../../lib/storagePaths";
import { uploadImage, uploadThumb, uploadVideo } from "../../../../lib/upload";
import { grabVideoFrame } from "../../../../lib/videoThumb";
import { useToast } from "../../../../components/ToastProvider";
import { normalizeApiError } from "../../../../lib/apiError";

type Props = {
	accessToken: string;
	profile: any;
};

export default function MediaStep({ accessToken, profile }: Props) {
	const [uid, setUid] = useState<string | null>(null);
	const [photoFile, setPhotoFile] = useState<File | null>(null);
	const [photoPreview, setPhotoPreview] = useState<string | null>(null);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [videoFile, setVideoFile] = useState<File | null>(null);
	const [videoPreviewUrl, setVideoPreviewUrl] = useState<string | null>(null);
	const [videoError, setVideoError] = useState<string | null>(null);
	const [savingVideo, setSavingVideo] = useState(false);

	const { show } = useToast();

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

	const onPickPhoto = useCallback((file?: File | null) => {
		setError(null);
		if (!file) {
			setPhotoFile(null);
			setPhotoPreview(null);
			return;
		}
		if (!file.type.startsWith("image/")) {
			setError("Please pick an image file");
			return;
		}
		if (file.size > 10 * 1024 * 1024) {
			setError("Image too large (max 10MB)");
			return;
		}
		setPhotoFile(file);
		setPhotoPreview(URL.createObjectURL(file));
	}, []);

	const save = useCallback(async () => {
		setError(null);
		if (!photoFile) {
			return;
		}
		if (!uid) {
			setError("No Supabase user id");
			return;
		}
		setSaving(true);
		try {
			const path = photoPath(uid);
			await uploadImage(photoFile, path);

			const apiBase = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001") + "/api";
			const res = await fetch(`${apiBase}/professionals/profile`, {
				method: "PATCH",
				headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
				body: JSON.stringify({ photoUrl: `storage://dev-assets/${path}` }),
			});
			if (!res.ok) {
				const payload = await res.json().catch(() => ({}));
				throw new Error(payload?.message || "Failed to save photo");
			}

			show({ variant: "success", message: "Photo saved" });
			setPhotoFile(null);
			setPhotoPreview(null);
		} catch (e: any) {
			setError(e?.message || "Upload failed");
			show({ variant: "error", title: "Photo upload failed", message: normalizeApiError(e) });
		} finally {
			setSaving(false);
		}
	}, [accessToken, photoFile, uid, show]);

	const onPickVideo = useCallback((file?: File | null) => {
		setVideoError(null);
		if (!file) {
			setVideoFile(null);
			setVideoPreviewUrl(null);
			return;
		}
		if (!file.type.startsWith("video/")) {
			setVideoError("Please pick a video file");
			return;
		}
		if (file.size > 200 * 1024 * 1024) {
			setVideoError("Video too large (max 200MB)");
			return;
		}
		setVideoFile(file);
		setVideoPreviewUrl(URL.createObjectURL(file));
	}, []);

	const saveVideo = useCallback(async () => {
		if (!videoFile) return;
		if (!uid) {
			setVideoError("No Supabase user id");
			return;
		}
		setSavingVideo(true);
		try {
			const vPath = videoPath(uid);
			await uploadVideo(videoFile, vPath);

			const thumbBlob = await grabVideoFrame(videoFile, 1);
			const tPath = thumbPath(uid, vPath);
			await uploadThumb(thumbBlob, tPath);

			const apiBase = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001") + "/api";
			const res = await fetch(`${apiBase}/professionals/profile`, {
				method: "PATCH",
				headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
				body: JSON.stringify({
					introVideoUrl: `storage://dev-assets/${vPath}`,
					videoThumbUrl: `storage://dev-assets/${tPath}`,
				}),
			});
			if (!res.ok) {
				const payload = await res.json().catch(() => ({}));
				throw new Error(payload?.message || "Failed to save video");
			}

			show({ variant: "success", message: "Video saved" });
			setVideoFile(null);
			setVideoPreviewUrl(null);
		} catch (e: any) {
			setVideoError(e?.message || "Upload failed");
			show({ variant: "error", title: "Video upload failed", message: normalizeApiError(e) });
		} finally {
			setSavingVideo(false);
		}
	}, [accessToken, uid, videoFile, show]);

	return (
		<section className="space-y-4">
			{error && (
				<div className="rounded border border-red-300 bg-red-50 p-2 text-sm text-red-700">
					{error}
				</div>
			)}

			<div className="grid gap-2">
				<label htmlFor="profile-photo" className="text-sm font-medium">
					Profile photo
				</label>
				<div className="flex items-center gap-4">
					<div className="h-20 w-20 overflow-hidden rounded-full border bg-gray-50">
						{photoPreview ? (
							<img src={photoPreview} alt="preview" className="h-full w-full object-cover" />
						) : profile?.photoUrl ? (
							<img src={profile.photoUrl} alt="current" className="h-full w-full object-cover" />
						) : (
							<div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
								No photo
							</div>
						)}
					</div>
					<input
						id="profile-photo"
						type="file"
						accept="image/*"
						onChange={(e) => onPickPhoto(e.target.files?.[0] || null)}
					/>
				</div>
			</div>

			<div className="grid gap-2">
				<label htmlFor="intro-vide" className="text-sm font-medium">
					Intro video
				</label>
				{videoError && (
					<div className="rounded border border-red-300 bg-red-50 p-2 text-sm text-red-700">
						{videoError}
					</div>
				)}
				<div className="space-y-3">
					<div className="aspect-video w-full overflow-hidden rounded-lg border bg-black/5">
						{videoPreviewUrl ? (
							<video className="h-full w-full" controls src={videoPreviewUrl} />
						) : profile?.introVideoUrl ? (
							<video
								className="h-full w-full"
								controls
								src={profile.introVideoUrl}
								poster={profile.videoThumbUrl ?? undefined}
							/>
						) : (
							<div className="flex h-full w-full items-center justify-center text-xs text-gray-500">
								No video selected
							</div>
						)}
					</div>
					<div className="flex items-center gap-3">
						<input
							id="intro-video"
							type="file"
							accept="video/*"
							onChange={(e) => onPickVideo(e.target.files?.[0] || null)}
						/>
					</div>
				</div>
			</div>

			<div className="flex justify-end gap-2">
				<button
					type="button"
					onClick={save}
					disabled={saving || !photoFile}
					className="rounded bg-black px-4 py-2 text-white disabled:opacity-60"
				>
					{saving ? "Saving…" : "Save photo"}
				</button>
				<button
					type="button"
					onClick={saveVideo}
					disabled={savingVideo || !saveVideo}
					className="rounded bg-black px-4 py-2 text-white disabled:opacity-60"
				>
					{saving ? "Saving…" : "Save video"}
				</button>
			</div>
		</section>
	);
}
