"use client";
import { Button } from "@ui/index";
import Image from "next/image";
import { motion } from "motion/react";

export default function Hero() {
	return (
		<section className="min-h-[100dvh] relative flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-20 section-landing pt-30 pb-20 lg:py-36">
			<div className="flex flex-col items-start max-w-2xl gap-5 lg:pb-24">
				<motion.span 
					className="text-sm font-semibold tracking-wide bg-accent text-primary px-3 py-1 rounded-md w-fit"
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.1 }}
				>
					Lleva la alta gastronomía a tu espacio
				</motion.span>

				<motion.h1 
					className="text-2xl lg:text-4xl font-semibold leading-tight"
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.2 }}
				>
					Profesionales excepcionales,
					<br />
					<span className="text-primary">estés donde estés.</span>
				</motion.h1>

				<motion.p 
					className="text-lg text-gray-600 leading-relaxed"
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.3 }}
				>
					Reserva expertos de confianza para tu próxima cena, celebración o estancia en una villa y
					disfruta de una experiencia premium de principio a fin.
				</motion.p>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.4 }}
				>
					<Button className="cursor-pointer my-2 lg:mb-0">Apúntate a la waitlist</Button>
				</motion.div>
				<motion.div 
					className="w-full flex flex-col lg:flex-row items-start justify-end gap-6 lg:gap-6"
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.5 }}
				>
					<Image
						src="/vector/arrow-apuntate.svg"
						alt="arrow"
						width={0}
						height={0}
						className="w-10 lg:w-16 h-auto rotate-[80deg] lg:rotate-0"
					/>
					<p className="text-pretty text-primary font-handwritten text-2xl lg:text-3xl">
						Únete a la lista de espera y te avisaremos <br className="hidden lg:block"/>cuando Senza esté disponible
					</p>
				</motion.div>
			</div>

			<div className="relative w-full max-w-md lg:max-w-md flex justify-center">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
				>
					<Image
						src="/images/hero.png"
						alt="Profesionales gastronómicos"
						width={766}
						height={1013}
						className=""
						priority
					/>
				</motion.div>
			</div>
		</section>
	);
}

