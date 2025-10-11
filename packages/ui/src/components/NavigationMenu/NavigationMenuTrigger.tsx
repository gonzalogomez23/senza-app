import { Trigger } from "@radix-ui/react-navigation-menu";
import type { ComponentProps } from "react";
import { ChevronDownIcon } from "lucide-react";
import { cn } from "@ui/lib/utils";
import { navigationMenuTriggerStyle } from "@ui/components/NavigationMenu/constants";

const NavigationMenuTrigger = ({
	className,
	children,
	...props
}: ComponentProps<typeof Trigger>) => {
	return (
		<Trigger
			data-slot="navigation-menu-trigger"
			className={cn(navigationMenuTriggerStyle(), "group", className)}
			{...props}
		>
			{children}{" "}
			<ChevronDownIcon
				className="relative top-[1px] ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180"
				aria-hidden="true"
			/>
		</Trigger>
	);
};

export default NavigationMenuTrigger;
