import { Separator } from "@radix-ui/react-select";
import { cn } from "@ui/lib/utils";
import type { ComponentProps } from "react";

const SelectSeparator = ({ className, ...props }: ComponentProps<typeof Separator>) => {
	return (
		<Separator
			data-slot="select-separator"
			className={cn("bg-border pointer-events-none -mx-1 my-1 h-px", className)}
			{...props}
		/>
	);
};

export default SelectSeparator;
