"use client";

import { Item } from "@radix-ui/react-accordion";
import { cn } from "@ui/lib/utils";
import type { ComponentProps } from "react";

const AccordionItem = ({ className, ...props }: ComponentProps<typeof Item>) => {
	return (
		<Item
			data-slot="accordion-item"
			className={cn("border-b last:border-b-0", className)}
			{...props}
		/>
	);
};

export default AccordionItem;
