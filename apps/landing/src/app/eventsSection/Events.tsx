import EventsSlider from "./EventsSlider";
import { EmblaOptionsType } from 'embla-carousel'
import AnimatedLine from "./AnimatedLine";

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

const OPTIONS: EmblaOptionsType = {
  containScroll: 'trimSnaps',
  align: 'start',
  skipSnaps: false,
  dragFree: false,
  slidesToScroll: 1
}
const SLIDE_COUNT = items.length
const SLIDES = Array.from(Array(SLIDE_COUNT).keys())

export default function Events() {
	return (
		<section className="section-landing">
			<div className="relative w-fit">
				<h2 className="text-2xl sm:text-3xl font-semibold">La experiencia perfecta</h2>
				<AnimatedLine
					className="absolute -right-2 w-screen bottom-0 h-2 border-b-2 border-primary flex-1 translate-x-full -translate-y-1 origin-left"
					initialScale={0.2}
				/>
			</div>
			<div className="pt-12 pb-6 lg:pt-16 lg:pb-4">
				<EventsSlider  slides={SLIDES} options={OPTIONS} />
			</div>

			<div className="relative w-fit ms-auto">
				<h2 className="text-2xl sm:text-3xl font-semibold">para cualquier evento.</h2>
				<AnimatedLine
					className="absolute -left-2 bottom-0 w-screen h-2 border-b-2 border-primary flex-1 -translate-x-full -translate-y-1 origin-left"
					initialScale={0.6}
				/>
			</div>
		</section>
	);
}
