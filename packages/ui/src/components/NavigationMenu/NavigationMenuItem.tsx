import { Item } from "@radix-ui/react-navigation-menu";
import { cn } from "@ui/lib/utils";
import type { ComponentProps } from "react";

const NavigationMenuItem = ({ className, ...props }: ComponentProps<typeof Item>) => {
	return <Item data-slot="navigation-menu-item" className={cn("relative", className)} {...props} />;
};

export default NavigationMenuItem;
