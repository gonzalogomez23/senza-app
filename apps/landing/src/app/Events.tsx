import Image from "next/image";

type Card = {
	title: string;
	tag?: string;
	src: string;
	width: number;
	height: number;
};

const items: Card[] = [
	{
		title: "Cenas privadas",
		tag: "Saborea",
		src: "/images/experiences/exp-cenas.webp",
		width: 1200,
		height: 800,
	},
	{
		title: "Estancias en villas",
		tag: "Disfruta",
		src: "/images/experiences/exp-villas.webp",
		width: 1200,
		height: 800,
	},
	{
		title: "Eventos y celebraciones",
		tag: "Celebra",
		src: "/images/experiences/exp-eventos.webp",
		width: 1200,
		height: 800,
	},
	{
		title: "Empresas y retiros",
		tag: "Conecta",
		src: "/images/experiences/exp-empresas.webp",
		width: 1200,
		height: 800,
	},
];

export default function Events() {
	return (
		<section className="mx-auto w-full px-6 sm:px-20 py-12">
			<div className="relative w-fit">
				<h2 className="text-2xl sm:text-4xl font-semibold">La experiencia perfecta</h2>
				<div className="absolute -right-2 bottom-0 w-screen h-px flex-1 bg-primary translate-x-full -translate-y-1" />
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-12">
				{items.map((item, i) => (
					<article key={i} className="relative rounded-3xl overflow-hidden shadow-sm aspect-video">
						<Image
							src={item.src}
							alt={item.title}
							width={item.width}
							height={item.height}
							className="w-full h-auto object-cover object-bottom"
							sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
							priority={i < 2}
						/>

						<div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />

						<h3 className="absolute left-6 bottom-5 text-white text-2xl sm:text-3xl font-medium drop-shadow">
							{item.title}
						</h3>

						{item.tag && (
							<span
								className="font-serif text-6xl absolute -right-5 -top-6 -rotate-90 origin-bottom-right text-white/30 select-none pointer-events-none"
								aria-hidden
							>
								{item.tag}
							</span>
						)}
					</article>
				))}
			</div>

			<div className="relative w-fit ms-auto">
				<h2 className="text-2xl sm:text-3xl font-semibold">para cualquier evento.</h2>
				<div className="absolute -left-2 bottom-0 w-screen h-px flex-1 bg-primary -translate-x-full -translate-y-1" />
			</div>
		</section>
	);
}
