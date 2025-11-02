"use client"

import { EmblaOptionsType } from 'embla-carousel'
import {
  PrevButton,
  NextButton,
  usePrevNextButtons
} from './ArrowButtons'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'

type PropType = {
  slides: number[]
  options?: EmblaOptionsType
}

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

const EventsCarousel: React.FC<PropType> = (props) => {
  const { slides, options } = props
  const [emblaRef, emblaApi] = useEmblaCarousel(options)

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick
  } = usePrevNextButtons(emblaApi)

  return (
    <section className="embla">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container flex gap-4 items-baseline">
            {items.map((item, i) => (
                <article key={i} className="embla__slide w-[300px] lg:w-[500px] flex-shrink-0 relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-sm aspect-video">
                    <Image
                        src={item.src}
                        alt={item.title}
                        width={item.width}
                        height={item.height}
                        className="w-full h-auto object-cover object-bottom"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                        priority={i < 2}
                    />

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/60 to-transparent" />

                    <h3 className="absolute left-6 bottom-5 text-white text-2xl sm:text-3xl font-medium drop-shadow">
                        {item.title}
                    </h3>

                    {item.tag && (
                        <span
                            className="font-serif text-4xl  lg:text-6xl absolute -right-3 lg:-right-5 -top-6 -rotate-90 origin-bottom-right text-white/30 select-none pointer-events-none"
                            aria-hidden
                        >
                            {item.tag}
                        </span>
                    )}
                </article>
            ))}
            <p className='embla__slide flex-shrink-0 font-serif text-center text-2xl lg:text-4xl flex items-center justify-center'>...y todo lo que se te ocurra</p>
        </div>
      </div>

      <div className="embla__controls hidden lg:block pt-4">
        <div className="embla__buttons flex gap-6">
          <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} className='rounded-md w-16 px-2 cursor-pointer py-4 hover:bg-accent transition-all duration-200'/>
          <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} className='rounded-md w-16 px-2 cursor-pointer py-4 hover:bg-accent transition-all duration-200'/>
        </div>
      </div>
    </section>
  )
}

export default EventsCarousel

