"use client"

import Image from "next/image";
import { CutleriesIcon, MagnifyingIcon, SwitchesIcon } from "@landing/icons";
import { motion } from "motion/react";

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
		<section className="flex flex-col-reverse xl:flex-row items-start xl:items-center justify-between gap-12 lg:gap-28 section-landing">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, amount: 0.5 }}
				transition={{ duration: 0.5, delay: 0.1 }}
				className="relative w-full max-w-sm mx-auto flex justify-center px-18 lg:px-0"
			>
				<Image
					src="/images/how-it-works.png"
					alt="Chef preparing a dish"
					width={500}
					height={500}
					className="w-full h-auto transform scale-x-[-1] -rotate-6"
					priority
				/>
			</motion.div>
			<div className="w-full flex flex-col items-start gap-6 relative lg:py-6">
				<div className="flex flex-col items-start gap-3 lg:gap-6">
					<motion.h2 
						className="text-2xl sm:text-4xl text-center font-semibold"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.5 }}
						transition={{ duration: 0.5, delay: 0.2 }}
					>
						¿Cómo funciona?
					</motion.h2>
					<motion.p 
						className="text-lg sm:text-xl text-gray-600 text-center lg:mb-4"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.5 }}
						transition={{ duration: 0.5, delay: 0.3 }}
					>
						Así funcionará Senza...
					</motion.p>
				</div>
				{steps.map((step, index) => {
					const Icon = step.icon;
					return (
						<motion.div
							key={step.number}
							initial={{ opacity: 0, x: -50 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
							className={`relative z-10 w-full flex ${step.justify}`}
						>
							<article className="w-full lg:w-3/4 max-w-xl relative flex items-start justify-center bg-white rounded-2xl py-4 px-8 shadow-md gap-4 lg:gap-8">
								<span className="font-serif text-4xl lg:text-6xl text-primary">{step.number}</span>
								<p className="text-md lg:text-xl relative z-10">
									{step.text}
								</p>
								<Icon className="text-accent w-14 h-14 absolute right-4 bottom-0 z-0" />
							</article>
						</motion.div>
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

