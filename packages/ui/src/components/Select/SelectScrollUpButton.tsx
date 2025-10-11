import { ScrollUpButton } from "@radix-ui/react-select";
import type { ComponentProps } from "react";
import { ChevronUpIcon } from "lucide-react";
import { cn } from "@ui/lib/utils";

const SelectScrollUpButton = ({ className, ...props }: ComponentProps<typeof ScrollUpButton>) => {
	return (
		<ScrollUpButton
			data-slot="select-scroll-up-button"
			className={cn("flex cursor-default items-center justify-center py-1", className)}
			{...props}
		>
			<ChevronUpIcon className="size-4" />
		</ScrollUpButton>
	);
};

export default SelectScrollUpButton;
