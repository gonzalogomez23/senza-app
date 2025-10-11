import { Value } from "@radix-ui/react-select";
import type { ComponentProps } from "react";

const SelectValue = ({ ...props }: ComponentProps<typeof Value>) => {
	return <Value data-slot="select-value" {...props} />;
};

export default SelectValue;
