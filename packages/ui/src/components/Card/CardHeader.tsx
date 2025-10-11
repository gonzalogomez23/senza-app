import { cn } from "@ui/lib/utils";
import type { ComponentProps } from "react";

const CardHeader = ({ className, ...props }: ComponentProps<"div">) => {
	return (
		<div
			data-slot="card-header"
			className={cn(
				"@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
				className,
			)}
			{...props}
		/>
	);
};

export default CardHeader;
