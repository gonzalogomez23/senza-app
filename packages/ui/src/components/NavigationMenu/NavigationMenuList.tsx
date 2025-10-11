import { List } from "@radix-ui/react-navigation-menu";
import type { ComponentProps } from "react";
import { cn } from "@ui/lib/utils";

const NavigationMenuList = ({ className, ...props }: ComponentProps<typeof List>) => {
	return (
		<List
			data-slot="navigation-menu-list"
			className={cn("group flex flex-1 list-none items-center justify-center gap-1", className)}
			{...props}
		/>
	);
};

export default NavigationMenuList;
