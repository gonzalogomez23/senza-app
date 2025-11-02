"use client"

import { Button, Input } from "@ui/index";
import Image from "next/image";
import { motion } from "motion/react";

export default function Waitlist() {
	return (
		<div className="relative w-full">
			<section className="lg:min-h-[600px] relative z-20 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 section-landing py-16">
				<div className="h-full flex flex-col items-start justify-center max-w-2xl gap-6 lg:pb-24">
					<motion.h2 
						className="text-2xl lg:text-4xl font-semibold text-white leading-tight"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.5 }}
						transition={{ duration: 0.5, delay: 0.1 }}
					>
						Senza está en camino
					</motion.h2>

					<motion.p 
						className="text-md sm:text-xl text-white leading-relaxed"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.5 }}
						transition={{ duration: 0.5, delay: 0.2 }}
					>
						Senza está a punto de llegar.
						<br />
						Estamos preparando una nueva forma de vivir la hospitalidad privada. Únete a nuestra
						lista para ser de los primeros en descubrirla.
					</motion.p>

					<div className="flex w-full max-w-sm items-center gap-2 py-3">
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
			<div className="bg-gradient-to-r from-black/90 to-black/70 lg:to-black/20 absolute w-full h-full top-0 left-0 z-10"></div>
			<div className="absolute w-full h-full top-0 left-0 z-0">
				<Image
					src="/images/background-waitlist.webp"
					alt="Profesionales gastronómicos"
					width={766}
					height={1013}
					className="w-full h-full object-cover object-[center_80%]"
					priority
				/>
			</div>
		</div>
	);
}

