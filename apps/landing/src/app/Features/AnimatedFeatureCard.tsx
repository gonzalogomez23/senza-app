"use client"

import { motion } from "motion/react"
import type { ComponentProps } from "react"

type AnimatedFeatureCardProps = {
	children: React.ReactNode;
} & Omit<ComponentProps<typeof motion.div>, "initial" | "whileInView" | "viewport" | "transition">

export default function AnimatedFeatureCard({ children, ...props }: AnimatedFeatureCardProps) {
	return (
		<motion.div
			{...props}
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true }}
			transition={{ duration: 0.5 }}
		>
			{children}
		</motion.div>
	);
}

