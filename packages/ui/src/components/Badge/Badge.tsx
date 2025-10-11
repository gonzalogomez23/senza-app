import { Slot } from "@radix-ui/react-slot";
import { badgeVariants } from "@ui/components/Badge/constants";
import { cn } from "@ui/lib/utils";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

const Badge = ({
	className,
	variant,
	asChild = false,
	...props
}: ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) => {
	const Comp = asChild ? Slot : "span";

	return (
		<Comp data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
	);
};

export default Badge;
