import { cn } from "@ui/lib/utils";
import type { ComponentProps } from "react";

function Textarea({ className, ...props }: ComponentProps<"textarea">) {
	return (
		<textarea
			data-slot="textarea"
			className={cn(
				"dark:bg-input/30 w-full  sm:min-w-md max-w-xl rounded-xl border border-input bg-transparent px-3 py-2 text-base transition-[color,box-shadow] outline-none placeholder:text-sm placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
				"focus-visible:ring-primary focus-visible:ring-2",
				"aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
				"field-sizing-content min-h-24",
				className,
			)}
			{...props}
		/>
	);
}

export default Textarea;
