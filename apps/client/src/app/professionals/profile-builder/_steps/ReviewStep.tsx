"use client";

export default function ReviewStep({ accessToken, profile }: any) {
	const publish = async () => {
		await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/professionals/profile/publish`, {
			method: "POST",
			headers: { Authorization: `Bearer ${accessToken}` },
		}).then(async (r) => {
			if (!r.ok) {
				const e = await r.json().catch(() => ({}));
				alert(`Publish failed:\n${JSON.stringify(e.errors || e, null, 2)}`);
				return;
			}
			window.location.href = `/professionals/${profile.publicSlug}`;
		});
	};

	return (
		<section className="space-y-4">
			<div className="rounded border p-4">
				<div className="font-medium">Everything ready?</div>
				<p className="text-sm opacity-75">
					Make sure photo, intro video, at least one cuisine, one active menu, and availability are
					set.
				</p>
			</div>
			<button type="button" onClick={publish} className="rounded bg-black px-4 py-2 text-white">
				Publish profile
			</button>
		</section>
	);
}
