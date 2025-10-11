import { cn } from "@ui/lib/utils";
import type { ComponentProps } from "react";

const CardFooter = ({ className, ...props }: ComponentProps<"div">) => {
	return (
		<div
			data-slot="card-footer"
			className={cn("flex items-center px-6 [.border-t]:pt-6", className)}
			{...props}
		/>
	);
};

export default CardFooter;
