import { cn } from "@ui/lib/utils";
import type { ComponentProps } from "react";

const CardContent = ({ className, ...props }: ComponentProps<"div">) => {
	return <div data-slot="card-content" className={cn("px-6", className)} {...props} />;
};

export default CardContent;
