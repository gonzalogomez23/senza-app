"use client"

import { motion } from "motion/react"

type AnimatedLineProps = {
	className: string;
	initialScale: number;
}

export default function AnimatedLine({ className, initialScale }: AnimatedLineProps) {
	return (
		<motion.div
			className={className}
			initial={{ scaleX: initialScale }}
			whileInView={{ scaleX: 1 }}
			viewport={{ once: true }}
			transition={{ duration: 2 }}
		/>
	);
}

