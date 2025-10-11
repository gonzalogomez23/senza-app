import { ScrollDownButton } from "@radix-ui/react-select";
import { cn } from "@ui/lib/utils";
import { ChevronDownIcon } from "lucide-react";
import type { ComponentProps } from "react";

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
