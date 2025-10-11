"use client";

import { Root } from "@radix-ui/react-select";
import type { ComponentProps } from "react";

const Select = ({ ...props }: ComponentProps<typeof Root>) => {
	return <Root data-slot="select" {...props} />;
};

export default Select;
