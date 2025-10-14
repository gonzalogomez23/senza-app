type PublicProfile = {
	slug: string;
	displayName: string;
	bio: string;
	photoUrl?: string | null;
	introVideoUrl?: string | null;
	videoThumbUrl?: string | null;
	cuisines: { slug: string; label: string }[];
	menus: { title: string; description: string; priceCents: number; imageUrl?: string | null }[];
	availability: string[];
	status: "PUBLISHED" | "VERIFIED";
};

async function getProfile(slug: string): Promise<PublicProfile> {
	const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/profiles/${slug}`, {
		next: { revalidate: 60 },
	});
	if (!res.ok) throw new Error("Not found");
	return res.json();
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const p = await getProfile(slug);

	return (
		<main className="mx-auto max-w-5xl p-6">
			<section className="flex gap-6 items-start">
				<img
					src={p.photoUrl ?? "/placeholder-avatar.jpg"}
					alt={p.displayName}
					className="h-32 w-32 rounded-full object-cover"
				/>
				<div>
					<h1 className="text-3xl font-semibold">{p.displayName}</h1>
					<p className="mt-2 text-muted-foreground">{p.bio}</p>
					<div className="mt-3 flex flex-wrap gap-2">
						{p.cuisines.map((c) => (
							<span key={c.slug} className="rounded-full border px-3 py-1 text-sm">
								{c.label}
							</span>
						))}
					</div>
				</div>
			</section>

			{p.introVideoUrl && (
				<section className="mt-8">
					<video
						className="w-full rounded-xl"
						poster={p.videoThumbUrl ?? undefined}
						controls
						src={p.introVideoUrl}
					>
						<track kind="captions" src="" srcLang="en" label="English captions" default />
						Your browser does not support the video tag.
					</video>
				</section>
			)}

			<section className="mt-10">
				<h2 className="text-2xl font-semibold">Menus</h2>
				<div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
					{p.menus.map((m, i) => (
						<article key={i} className="rounded-xl border p-4">
							{m.imageUrl && (
								<img
									src={m.imageUrl}
									alt={m.title}
									className="mb-3 h-40 w-full object-cover rounded-lg"
								/>
							)}
							<h3 className="text-lg font-medium">{m.title}</h3>
							<p className="mt-1 text-sm text-muted-foreground">{m.description}</p>
							<div className="mt-2 font-semibold">€{(m.priceCents / 100).toFixed(2)}</div>
						</article>
					))}
				</div>
			</section>
		</main>
	);
}
