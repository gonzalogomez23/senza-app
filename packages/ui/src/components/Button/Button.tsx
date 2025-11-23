import { Slot } from "@radix-ui/react-slot";
import { buttonVariants } from "@ui/components/Button/constants";
import { cn } from "@ui/lib/utils";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

const Button = ({
	className,
	variant = "default",
	size,
	asChild = false,
	...props
}: ComponentProps<"button"> &
	VariantProps<typeof buttonVariants> & {
		asChild?: boolean;
	}) => {
	const Comp = asChild ? Slot : "button";
	const base =
      "text-base inline-flex items-center gap-2 justify-center rounded-xl px-6 py-2 transition cursor-pointer";
    const variants = {
      default: "bg-primary text-white hover:opacity-90",
      outline: "border border-primary text-primary hover:bg-primary hover:text-white hover:opacity-90",
      ghost: "text-subtle-foreground border border-border hover:bg-accent",
    } as const;

	return (
		<Comp
			data-slot="button"
			className={cn(base, variants[variant as keyof typeof variants] || "", className)}
			{...props}
		/>
	);
};

export default Button;
