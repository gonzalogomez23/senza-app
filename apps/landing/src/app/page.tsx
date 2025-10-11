import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Senza - Landing",
	description: "Everything you need to book a private chef.",
	alternates: { canonical: "/" },
	openGraph: { url: "/" },
};

export default function Home() {
	return (
		<main style={{ padding: 24 }}>
			<h1>Senza - Landing Page</h1>
			<p>Crafted meals, on demand.</p>
		</main>
	);
}
