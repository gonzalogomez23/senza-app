import { Item } from "@radix-ui/react-navigation-menu";
import type { ComponentProps } from "react";
import { cn } from "@ui/lib/utils";

const NavigationMenuItem = ({ className, ...props }: ComponentProps<typeof Item>) => {
	return <Item data-slot="navigation-menu-item" className={cn("relative", className)} {...props} />;
};

export default NavigationMenuItem;
