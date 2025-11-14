import type { Metadata } from "next";
import { Button } from "@ui/index";
import Image from "next/image";
import Link from "next/link";
import Footer from "@client/components/Footer";
import { ArrowLeftIcon, ShieldAlertIcon } from "lucide-react";

export const metadata: Metadata = {
	title: "403 - Acceso denegado",
	description: "No tienes permiso para acceder a esta página en Senza.",
	robots: { index: false, follow: false },
};

export default function Forbidden() {
	return (
		<>
			<div className="min-h-screen flex flex-col items-center justify-center section-landing relative z-10">
				<div className="flex flex-col items-center text-center max-w-2xl gap-8">
					<div className="relative">
						<h1 className="text-9xl lg:text-9xl font-bold text-accent font-serif">
							403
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
						<h2 className="text-2xl lg:text-3xl font-semibold text-subtle-foreground">
							Acceso restringido
						</h2>
						<p className="text-lg text-gray-600 leading-relaxed">
							Parece que no tienes los permisos necesarios para ver esta página. Si crees que se trata
							de un error, contacta a nuestro equipo para ayudarte.
						</p>
					</div>
					<div className="flex flex-col sm:flex-row justify-center items-center gap-2 w-full">
						<Link href="/auth/signin">
							<Button>
								<ArrowLeftIcon className="w-4 h-4 me-2" />
								Volver al inicio de sesión
							</Button>
						</Link>
						<Link href="mailto:admin@senzaapp.com">
							<Button variant="ghost" className="text-primary">
								Contactar con Senza
							</Button>
						</Link>
					</div>
				</div>
			</div>
			<Footer />
		</>
	);
}

