"use client";

import { Image } from "@radix-ui/react-avatar";
import { cn } from "@ui/lib/utils";
import type { ComponentProps } from "react";

const AvatarImage = ({ className, ...props }: ComponentProps<typeof Image>) => {
	return (
		<Image
			data-slot="avatar-image"
			className={cn("aspect-square size-full", className)}
			{...props}
		/>
	);
};

export default AvatarImage;
