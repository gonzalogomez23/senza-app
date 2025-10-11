import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import type { ComponentProps } from "react";

const DropdownMenuSub = ({ ...props }: ComponentProps<typeof DropdownMenuPrimitive.Sub>) => {
	return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />;
};

export default DropdownMenuSub;
