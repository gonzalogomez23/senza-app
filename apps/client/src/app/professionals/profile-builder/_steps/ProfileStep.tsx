"use client";

import { useState } from "react";
import { uploadImage, uploadVideo } from "../../../../lib/upload";
import { photoPath, videoPath, thumbPath } from "../../../../lib/storagePaths";
import { grabVideoFrame } from "../../../../lib/videoThumb";

export default function ProfileStep({ accessToken, me, profile }: any) {
	const uid = me.user?.supabaseUid ?? me.user?.supabaseUid;
	const [displayName, setDisplayName] = useState(profile?.displayName || me.user?.name || "");
	const [bio, setBio] = useState(profile?.bio || "");
	const [slug, setSlug] = useState(profile?.publicSlug || "");

	const [photoFile, setPhotoFile] = useState<File | null>(null);
	const [videoFile, setVideoFile] = useState<File | null>(null);
	const [saving, setSaving] = useState(false);

	const saveProfile = async () => {
		setSaving(true);
		let photoKey = profile?.photoUrl?.startsWith("storage://")
			? profile.photoUrl.replace("storage://dev-assets/", "")
			: null;
		let videoKey = profile?.introVideoUrl?.startsWith("storage://")
			? profile.introVideoUrl.replace("storage://dev-assets/", "")
			: null;
		let thumbKey = profile?.videoThumbUrl?.startsWith("storage://")
			? profile.videoThumbUrl.replace("storage://dev-assets/", "")
			: null;

		if (photoFile) {
			const p = photoPath(uid);
			await uploadImage(uid, photoFile, p);
			photoKey = p;
		}
		if (videoFile) {
			const v = videoPath(uid);
			await uploadVideo(uid, videoFile, v);
			videoKey = v;

			const b = await grabVideoFrame(videoFile, 1);
			const t = thumbPath(uid, v);
			await uploadImage(uid, new File([b], "thumb.jpg", { type: "image/jpeg" }), t);
			thumbKey = t;
		}

		if (slug && slug !== profile?.publicSlug) {
			await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/professionals/profile/slug`, {
				method: "POST",
				headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
				body: JSON.stringify({ slug }),
			}).then((r) => {
				if (!r.ok) return r.json().then((e) => Promise.reject(e));
			});
		}

		await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/professionals/profile`, {
			method: "PATCH",
			headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
			body: JSON.stringify({
				displayName,
				bio,
				photoUrl: photoKey ? `storage://dev-assets/${photoKey}` : undefined,
				introVideoUrl: videoKey ? `storage://dev-assets/${videoKey}` : undefined,
				videoThumbUrl: thumbKey ? `storage://dev-assets/${thumbKey}` : undefined,
			}),
		}).then((r) => {
			if (!r.ok) return r.json().then((e) => Promise.reject(e));
		});

		setSaving(false);
		window.location.href = "/professionals/profile-builder?step=1";
	};

	return (
		<section className="space-y-4">
			<div className="grid gap-3">
				<label htmlFor="name" className="text-sm">
					Display name
				</label>
				<input
					id="name"
					className="rounded border p-2"
					value={displayName}
					onChange={(e) => setDisplayName(e.target.value)}
				/>
			</div>
			<div className="grid gap-3">
				<label htmlFor="bio" className="text-sm">
					Bio
				</label>
				<textarea
					id="bio"
					className="rounded border p-2"
					rows={4}
					value={bio}
					onChange={(e) => setBio(e.target.value)}
				/>
			</div>
			<div className="grid gap-3">
				<label htmlFor="public-slug" className="text-sm">
					Public slug
				</label>
				<input
					id="public-slug"
					className="rounded border p-2"
					placeholder="professionals-alejandro"
					value={slug}
					onChange={(e) => setSlug(e.target.value)}
				/>
			</div>

			<div className="grid sm:grid-cols-2 gap-4">
				<div>
					<label htmlFor="profile-photo" className="block text-sm mb-2">
						Profile photo
					</label>
					<input
						id="profile-photo"
						type="file"
						accept="image/*"
						onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
					/>
				</div>
				<div>
					<label htmlFor="intro-video" className="block text-sm mb-2">
						Intro video
					</label>
					<input
						id="intro-video"
						type="file"
						accept="video/*"
						onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
					/>
				</div>
			</div>

			<button
				type="button"
				onClick={saveProfile}
				disabled={saving}
				className="rounded bg-black px-4 py-2 text-white"
			>
				{saving ? "Saving…" : "Save & Continue"}
			</button>
		</section>
	);
}
