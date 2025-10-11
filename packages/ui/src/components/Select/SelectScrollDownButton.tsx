import { ScrollDownButton } from "@radix-ui/react-select";
import type { ComponentProps } from "react";
import { ChevronDownIcon } from "lucide-react";
import { cn } from "@ui/lib/utils";

const SelectScrollDownButton = ({
	className,
	...props
}: ComponentProps<typeof ScrollDownButton>) => {
	return (
		<ScrollDownButton
			data-slot="select-scroll-down-button"
			className={cn("flex cursor-default items-center justify-center py-1", className)}
			{...props}
		>
			<ChevronDownIcon className="size-4" />
		</ScrollDownButton>
	);
};

export default SelectScrollDownButton;
