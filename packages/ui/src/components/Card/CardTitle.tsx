import { cn } from "@ui/lib/utils";
import type { ComponentProps } from "react";

const CardTitle = ({ className, ...props }: ComponentProps<"div">) => {
	return (
		<div
			data-slot="card-title"
			className={cn("leading-none font-semibold", className)}
			{...props}
		/>
	);
};

export default CardTitle;
