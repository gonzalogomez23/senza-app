import { Label } from "@radix-ui/react-select";
import { cn } from "@ui/lib/utils";
import type { ComponentProps } from "react";

const SelectLabel = ({ className, ...props }: ComponentProps<typeof Label>) => {
	return (
		<Label
			data-slot="select-label"
			className={cn("text-muted-foreground px-2 py-1.5 text-xs", className)}
			{...props}
		/>
	);
};

export default SelectLabel;
