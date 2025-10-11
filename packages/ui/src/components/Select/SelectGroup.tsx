import { Group } from "@radix-ui/react-select";
import type { ComponentProps } from "react";

const SelectGroup = ({ ...props }: ComponentProps<typeof Group>) => {
	return <Group data-slot="select-group" {...props} />;
};

export default SelectGroup;
