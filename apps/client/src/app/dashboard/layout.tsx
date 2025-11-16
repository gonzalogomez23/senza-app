import type { ReactNode } from "react";
import Header from "@client/components/Header";
import Footer from "@client/components/Footer";

export default function AppLayout({ children }: { children: ReactNode }) {
	return (
		<div className="min-h-screen">
			<Header />
			{children}
			<Footer />
		</div>
	);
}

