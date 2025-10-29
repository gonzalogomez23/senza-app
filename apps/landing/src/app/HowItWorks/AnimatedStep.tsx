"use client"

import { motion } from "motion/react"
import type { ComponentProps } from "react"

type AnimatedStepProps = {
	delay: number;
	children: React.ReactNode;
} & Omit<ComponentProps<typeof motion.div>, "initial" | "whileInView" | "viewport" | "transition">

export default function AnimatedStep({ delay, children, ...props }: AnimatedStepProps) {
	return (
		<motion.div
			{...props}
			initial={{ opacity: 0, x: -50 }}
			whileInView={{ opacity: 1, x: 0 }}
			viewport={{ once: true }}
			transition={{ duration: 0.6, delay }}
		>
			{children}
		</motion.div>
	);
}

