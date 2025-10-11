import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Senza - Client",
	description: "Everything you need to book a private chef.",
	alternates: { canonical: "/" },
	openGraph: { url: "/" },
};

export default function Home() {
	return (
		<main style={{ padding: 24 }}>
			<h1>Senza - Client Page</h1>
			<p>Private Chef Dashboard.</p>
		</main>
	);
}
