import type { Metadata } from "next";
import { Button } from "@ui/index";
import Image from "next/image";
import Link from "next/link";
import Footer from "../components/Footer";
import { ArrowLeftIcon } from "lucide-react";

export const metadata: Metadata = {
	title: "404 - Página no encontrada",
	description: "La página que buscas no existe. Regresa al inicio de Senza.",
	robots: { index: false, follow: false },
};

export default function NotFound() {
	return (
		<>
			<div className="min-h-screen flex flex-col items-center justify-center section-landing relative z-10">
				<div className="flex flex-col items-center text-center max-w-2xl gap-8">
					<div className="relative">
						<h1 className="text-8xl lg:text-9xl font-bold text-primary font-serif opacity-20">
							404
						</h1>
						<div className="absolute inset-0 flex items-center justify-center">
							<Image
								src="/senza-caja.svg"
								alt="Senza logo"
								width={120}
								height={120}
								className="w-24 h-24 lg:w-32 lg:h-32"
							/>
						</div>
					</div>

					<div className="space-y-4">
						<h2 className="text-2xl lg:text-3xl font-semibold text-foreground">
							¡Ups! Esta página se ha perdido
						</h2>
						<p className="text-lg text-gray-600 leading-relaxed">
							Parece que la página que buscas no existe o se ha movido. 
							No te preocupes, nuestros chefs expertos te ayudarán a encontrar 
							lo que necesitas.
						</p>
					</div>
                    <Link href="/" className="flex-1">
                        <Button className="w-full cursor-pointer">
                            <ArrowLeftIcon className="w-4 h-4" />
                            Volver al inicio
                        </Button>
                    </Link>
				</div>
			</div>
			<Footer />
		</>
	);
}
