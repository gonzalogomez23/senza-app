import type { Metadata } from "next";
import Hero from "../components/Home/Hero";
import Events from "../components/Home/eventsSection/Events";
import HowItWorks from "../components/Home/HowItWorks";
import Features from "../components/Home/Features";
import Waitlist from "../components/Home/Waitlist";

export const metadata: Metadata = {
	title: "Senza - Landing",
	description: "Everything you need to book a private chef.",
	alternates: { canonical: "/" },
	openGraph: { url: "/" },
};

export default function Home() {
	return (
		<>
			<main className="grow relative z-10 overflow-hidden">
				<div className="w-full">
					<Hero />
					<Events />
					<HowItWorks />
					<Features />
					<Waitlist />
				</div>
			</main>
		</>
	);
}
