import { Button, Input } from "@ui/index";
import Image from "next/image";

export default function Waitlist() {
	return (
		<div className="relative w-full">
			<section className="relative z-20 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 px-6 sm:px-20 py-12">
				<div className="flex flex-col items-start max-w-2xl gap-5 pb-24">
					<h2 className="text-2xl lg:text-4xl font-semibold text-white leading-tight">
						Senza está en camino
					</h2>

					<p className="text-lg text-white leading-relaxed">
						Senza está a punto de llegar.
						<br />
						Estamos preparando una nueva forma de vivir la hospitalidad privada. Únete a nuestra
						lista para ser de los primeros en descubrirla.
					</p>

					<div className="flex w-full max-w-sm items-center gap-2">
						<Input
							id="email"
							type="email"
							placeholder="Email"
							className="placeholder:text-white text-white bg-transparent border-white focus-visible:ring-primary focus-visible:border-none focus-visible:ring-offset-0"
						/>
						<Button
							type="submit"
							className="cursor-pointer text-white bg-primary hover:bg-primary/90"
						>
							Apúntate
						</Button>
					</div>
				</div>
			</section>
			<div className="bg-gradient-to-r from-black/90 to-black/50 lg:to-black/20 absolute w-full h-full top-0 left-0 z-10"></div>
			<div className="absolute w-full h-full object-cover top-0 left-0 z-0">
				<Image
					src="/images/background-waitlist.webp"
					alt="Profesionales gastronómicos"
					width={766}
					height={1013}
					className="w-full h-full object-cover"
					priority
				/>
			</div>
		</div>
	);
}
