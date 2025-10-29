import type { Metadata } from "next";
import Header from "./Header";
import Hero from "./Hero";
import Events from "./eventsSection/Events";
import HowItWorks from "./HowItWorks/HowItWorks";
import Features from "./Features/Features";
import Waitlist from "./Waitlist";
import Footer from "./Footer";

export const metadata: Metadata = {
	title: "Senza - Landing",
	description: "Everything you need to book a private chef.",
	alternates: { canonical: "/" },
	openGraph: { url: "/" },
};

export default function Home() {
	return (
		<>
			<Header className="relative z-20" />
			<main className="grow relative z-10 overflow-hidden">
				<div className="w-full">
					<Hero />
					<Events />
					<HowItWorks />
					<Features />
					<Waitlist />
				</div>
			</main>
			<Footer />
		</>
	);
}
