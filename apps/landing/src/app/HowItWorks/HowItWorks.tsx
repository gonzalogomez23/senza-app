import Image from "next/image";
import { CutleriesIcon, MagnifyingIcon, SwitchesIcon } from "@landing/icons";
import AnimatedStep from "./AnimatedStep";

const steps = [
	{
		number: 1,
		text: "Encuentra a los profesionales ideales para tu evento",
		icon: MagnifyingIcon,
		justify: "justify-start"
	},
	{
		number: 2,
		text: "Personaliza la experiencia según tus preferencias",
		icon: SwitchesIcon,
		justify: "justify-center"
	},
	{
		number: 3,
		text: "Disfruta del servicio, con todo gestionado de forma segura y transparente",
		icon: CutleriesIcon,
		justify: "justify-end"
	}
];

export default function HowItWorks() {
	return (
		<section className="flex flex-col-reverse xl:flex-row items-start justify-between gap-12 lg:gap-28 section-landing">
			<div className="relative w-full max-w-sm mx-auto flex justify-center px-10 lg:px-0">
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
				<div className="flex flex-col items-start gap-3 lg:gap-6">
					<h2 className="text-2xl sm:text-4xl text-center font-semibold">¿Cómo funciona?</h2>
					<p className="text-lg sm:text-xl text-gray-600 text-center lg:mb-4">
						Así funcionará Senza...
					</p>
				</div>
				{steps.map((step, index) => {
					const Icon = step.icon;
					return (
						<AnimatedStep
							key={step.number}
							delay={index * 0.1 + 0.3}
							className={`relative z-10 w-full flex ${step.justify}`}
						>
							<article className="w-full lg:w-3/4 max-w-xl relative flex items-start justify-center bg-white rounded-2xl py-4 px-8 shadow-md gap-4 lg:gap-8">
								<span className="font-serif text-4xl lg:text-6xl text-primary">{step.number}</span>
								<p className="text-md lg:text-xl relative z-10">
									{step.text}
								</p>
								<Icon className="text-accent w-14 h-14 absolute right-4 bottom-0 z-0" />
							</article>
						</AnimatedStep>
					);
				})}
				<Image
					src="/vector/how-it-works/arrow-how-it-works.svg"
					alt="arrow"
					width={0}
					height={0}
					className="hidden lg:block w-32 h-auto absolute right-0 bottom-32 z-0"
				/>
			</div>
		</section>
	);
}
