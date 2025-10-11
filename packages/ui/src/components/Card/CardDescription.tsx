import { cn } from "@ui/lib/utils";
import type { ComponentProps } from "react";

const CardDescription = ({ className, ...props }: ComponentProps<"div">) => {
	return (
		<div
			data-slot="card-description"
			className={cn("text-muted-foreground text-sm", className)}
			{...props}
		/>
	);
};

export default CardDescription;
