"use client"

import { MoneyLockIcon } from "@landing/icons";
import { CalendarDays, UserCheck, MessagesSquare } from "lucide-react";
import { motion } from "motion/react";

const Features = () => {
	const features = [
		{
			title: "Perfiles verificados",
			text: "Solo trabajamos con expertos evaluados y de confianza.",
			icon: UserCheck,
		},
		{
			title: "Sistema de reservas integrado",
			text: "Encuentra, agenda y disfruta, todo desde un mismo lugar.",
			icon: CalendarDays,
		},
		{
			title: "Comunicación directa",
			text: "Define cada detalle con el profesional desde tu panel privado.",
			icon: MessagesSquare,
		},
		{
			title: "Pagos seguros",
			text: "Tu reserva está protegida hasta que el servicio se completa.",
			icon: MoneyLockIcon,
		},
	];

	return (
		<section className="flex flex-col items-center gap-4 lg:gap-8 section-landing pb-20 lg:pb-28">
			<div className="max-w-xl flex flex-col lg:items-center gap-3 lg:gap-6">
				<motion.h2 
					className="text-2xl sm:text-4xl font-semibold"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.5 }}
					transition={{ duration: 0.5, delay: 0.1 }}
				>
					¿Qué incluye Senza?
				</motion.h2>
				<motion.p 
					className="text-pretty text-md sm:text-xl text-gray-600 lg:text-center mb-0 lg:mb-4"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.5 }}
					transition={{ duration: 0.5, delay: 0.2 }}
				>
					Senza te conecta con chefs profesionales para crear experiencias a medida,
					sin complicaciones.
				</motion.p>
			</div>

			<div className="relative lg:py-8">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-6 lg:px-24 mb-6 lg:mb-12">
					{features.map((feature, i) => {
						const Icon = feature.icon;
						return (
							<motion.div
								key={i}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.5 }}
								className="flex items-start gap-4 rounded-2xl bg-white shadow-md p-6"
							>
								<div className="flex-shrink-0">
									<Icon className="text-primary w-8 h-8" />
								</div>
								<div>
									<h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
									<p className="text-gray-600 text-sm mt-1">{feature.text}</p>
								</div>
							</motion.div>
						);
					})}
				</div>
				<p className="font-serif text-center text-2xl lg:text-4xl">...y mucho más</p>
				<motion.svg
					className="hidden lg:block w-auto h-full absolute left-0 top-0"
					viewBox="0 0 41 425"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8 }}
				>
					<path
						d="M41 423.735C18.9086 423.735 1 405.827 1 383.735V41C1 18.9086 18.9086 1 41 1"
						stroke="#741A28"
					/>
				</motion.svg>
				<motion.svg
					className="hidden lg:block w-auto h-full absolute right-0 top-0 -scale-x-100"
					viewBox="0 0 41 425"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8 }}
				>
					<path
						d="M41 423.735C18.9086 423.735 1 405.827 1 383.735V41C1 18.9086 18.9086 1 41 1"
						stroke="#741A28"
					/>
				</motion.svg>
			</div>
		</section>
	);
};

export default Features;

