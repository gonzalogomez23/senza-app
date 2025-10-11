"use client";

import { Fallback } from "@radix-ui/react-avatar";
import { cn } from "@ui/lib/utils";
import type { ComponentProps } from "react";

const AvatarFallback = ({ className, ...props }: ComponentProps<typeof Fallback>) => {
	return (
		<Fallback
			data-slot="avatar-fallback"
			className={cn("bg-muted flex size-full items-center justify-center rounded-full", className)}
			{...props}
		/>
	);
};

export default AvatarFallback;
