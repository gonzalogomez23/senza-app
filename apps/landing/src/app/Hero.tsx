import { Button } from "@ui/index";
import Image from "next/image";

export default function Hero() {
	return (
		<section className="relative flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 px-6 sm:px-20 py-12">
			<div className="flex flex-col items-start max-w-2xl gap-5 pb-24">
				<span className="text-sm font-semibold tracking-wide bg-accent text-primary px-3 py-1 rounded-md w-fit">
					Lleva la alta gastronomía a tu espacio
				</span>

				<h1 className="text-2xl lg:text-4xl font-semibold leading-tight">
					Profesionales excepcionales,
					<br />
					<span className="text-primary">estés donde estés.</span>
				</h1>

				<p className="text-lg text-gray-600 leading-relaxed">
					Reserva expertos de confianza para tu próxima cena, celebración o estancia en una villa y
					disfruta de una experiencia premium de principio a fin.
				</p>

				<Button className="cursor-pointer">Contacta con nosotros</Button>
				<div className="w-full flex items-start justify-end gap-6">
					<Image
						src="/vector/arrow-apuntate.svg"
						alt="arrow"
						width={0}
						height={0}
						className="w-16 h-auto"
					/>
					<p className="text-primary font-handwritten text-3xl">
						Únete a la lista de espera y te avisaremos
						<br />
						cuando Senza esté disponible
					</p>
				</div>
			</div>

			<div className="relative w-full max-w-md lg:max-w-md flex justify-center">
				<Image
					src="/images/hero.png"
					alt="Profesionales gastronómicos"
					width={766}
					height={1013}
					className=""
					priority
				/>
			</div>
		</section>
	);
}
