"use client"

import { motion } from "motion/react"
import Image from "next/image"

type AnimatedHeroImageProps = {
	src: string;
	alt: string;
	width: number;
	height: number;
	className?: string;
}

export default function AnimatedHeroImage({ src, alt, width, height, className }: AnimatedHeroImageProps) {
	return (
		<motion.div
			className={className}
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8 }}
		>
			<Image
				src={src}
				alt={alt}
				width={width}
				height={height}
				className=""
				priority
			/>
		</motion.div>
	);
}


