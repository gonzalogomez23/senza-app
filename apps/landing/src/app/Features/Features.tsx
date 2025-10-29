import { UserCheckIcon, CalendarIcon, ChatIcon, MoneyLockIcon } from "@landing/icons";
import AnimatedFeatureCard from "./AnimatedFeatureCard";
import AnimatedSvgDecoration from "./AnimatedSvgDecoration";

const Features = () => {
	const features = [
		{
			title: "Perfiles verificados",
			text: "Solo trabajamos con expertos evaluados y de confianza.",
			icon: UserCheckIcon,
		},
		{
			title: "Sistema de reservas integrado",
			text: "Encuentra, agenda y disfruta, todo desde un mismo lugar.",
			icon: CalendarIcon,
		},
		{
			title: "Comunicación directa",
			text: "Define cada detalle con el profesional desde tu panel privado.",
			icon: ChatIcon,
		},
		{
			title: "Pagos seguros",
			text: "Tu reserva está protegida hasta que el servicio se completa.",
			icon: MoneyLockIcon,
		},
	];

	return (
		<section className="flex flex-col items-center gap-4 lg:gap-8 section-landing pb-12 lg:pb-28">
			<div className="max-w-xl flex flex-col lg:items-center gap-3 lg:gap-6">
				<h2 className="text-2xl sm:text-4xl font-semibold">¿Qué incluye Senza?</h2>
				<p className="text-pretty text-md sm:text-xl text-gray-600 lg:text-center mb-0 lg:mb-4">
					Senza te conecta con chefs profesionales para crear experiencias a medida,
					sin complicaciones.
				</p>
			</div>

			<div className="relative lg:py-8">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-6 lg:px-24 mb-6 lg:mb-12">
					{features.map((feature, i) => {
						const Icon = feature.icon;
						return (
							<AnimatedFeatureCard key={i} className="flex items-start gap-4 rounded-2xl bg-white shadow-md p-6">
								<div className="flex-shrink-0">
									<Icon className="text-primary w-8" />
								</div>
								<div>
									<h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
									<p className="text-gray-600 text-sm mt-1">{feature.text}</p>
								</div>
							</AnimatedFeatureCard>
						);
					})}
				</div>
				<p className="font-serif text-center text-2xl lg:text-4xl">...y mucho más</p>
				<AnimatedSvgDecoration className="hidden lg:block w-auto h-full absolute left-0 top-0" />
				<AnimatedSvgDecoration className="hidden lg:block w-auto h-full absolute right-0 top-0 -scale-x-100" />
			</div>
		</section>
	);
};

export default Features;
