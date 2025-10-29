"use client"

import { motion } from "motion/react"

type AnimatedSvgDecorationProps = {
	className?: string;
}

export default function AnimatedSvgDecoration({ className }: AnimatedSvgDecorationProps) {
	return (
		<motion.svg
			className={className}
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
	);
}

