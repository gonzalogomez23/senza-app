import Image from "next/image";
import { CutleriesIcon, MagnifyingIcon, SwitchesIcon } from "@landing/icons";
// import { Heart } from 'lucide-react'

export default function HowItWorks() {
	return (
		<section className="flex flex-col-reverse xl:flex-row items-start justify-between gap-12 lg:gap-28 px-6 sm:px-20 py-12">
			<div className="relative w-full max-w-md lg:max-w-sm flex justify-center">
				<Image
					src="/images/how-it-works.png"
					alt="Chef preparing a dish"
					width={500}
					height={500}
					className="w-full h-auto transform scale-x-[-1] -rotate-6"
					priority
				/>
			</div>
			<div className="w-full flex flex-col items-start gap-6 relative lg:py-6">
				<div className="flex flex-col items-start gap-6">
					<h2 className="text-2xl sm:text-4xl text-center font-semibold">¿Cómo funciona?</h2>
					<p className="text-lg sm:text-xl text-gray-600 text-center mb-4">
						Así funcionará Senza...
					</p>
				</div>
				<div className="relative z-10 w-full flex justify-start">
					<article className="w-full lg:w-3/4 max-w-xl relative flex items-start justify-center bg-white rounded-2xl py-4 px-8 shadow-md gap-8">
						<span className="font-serif text-6xl text-primary">1</span>
						<p className="text-xl relative z-10">
							Encuentra a los profesionales ideales para tu evento
						</p>
						<MagnifyingIcon className="text-accent w-14 h-14 absolute right-4 bottom-0 z-0" />
					</article>
				</div>
				<div className="relative z-10 w-full flex justify-center">
					<article className="w-full lg:w-3/4 max-w-xl relative flex items-start justify-center bg-white rounded-2xl py-4 px-8 shadow-md gap-8">
						<span className="font-serif text-6xl text-primary">2</span>
						<p className="text-xl relative z-10">
							Personaliza la experiencia según tus preferencias
						</p>
						<SwitchesIcon className="text-accent w-14 h-14 absolute right-4 bottom-0 z-0" />
					</article>
				</div>
				<div className="relative z-10 w-full flex justify-end">
					<article className="w-full lg:w-3/4 max-w-xl relative flex items-start justify-center bg-white rounded-2xl py-4 px-8 shadow-md gap-8">
						<span className="font-serif text-6xl text-primary">3</span>
						<p className="text-xl relative z-10">
							Disfruta del servicio, con todo gestionado de forma segura y transparente
						</p>
						<CutleriesIcon className="text-accent w-14 h-14 absolute right-4 bottom-0 z-0" />
					</article>
				</div>
				<Image
					src="/vector/how-it-works/arrow-how-it-works.svg"
					alt="arrow"
					width={0}
					height={0}
					className="hidden xl:block w-32 h-auto absolute right-0 bottom-32 z-0"
				/>
			</div>
		</section>
	);
}
