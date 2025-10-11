import type { Meta, StoryObj } from "@storybook/react";
import Input from "./Input";

const meta: Meta<typeof Input> = {
	title: "Components/Input",
	component: Input,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
	argTypes: {
		type: {
			control: { type: "select" },
			options: ["text", "email", "password", "number", "tel", "url", "search", "file"],
		},
		disabled: {
			control: { type: "boolean" },
		},
		placeholder: {
			control: { type: "text" },
		},
	},
	args: {
		placeholder: "Enter text...",
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		placeholder: "Default input",
	},
};

export const Types: Story = {
	render: () => (
		<div className="w-80 space-y-4">
			<Input type="text" placeholder="Text input" />
			<Input type="email" placeholder="Email input" />
			<Input type="password" placeholder="Password input" />
			<Input type="number" placeholder="Number input" />
			<Input type="tel" placeholder="Phone input" />
			<Input type="url" placeholder="URL input" />
			<Input type="search" placeholder="Search input" />
		</div>
	),
};

export const States: Story = {
	render: () => (
		<div className="w-80 space-y-4">
			<Input placeholder="Normal state" />
			<Input placeholder="Disabled state" disabled />
			<Input placeholder="With value" defaultValue="Pre-filled text" />
			<Input placeholder="Required field" required />
		</div>
	),
};

export const WithLabel: Story = {
	render: () => (
		<div className="w-80 space-y-4">
			<div className="space-y-2">
				<label htmlFor="email" className="text-sm font-medium">
					Email
				</label>
				<Input id="email" type="email" placeholder="Enter your email" />
			</div>
			<div className="space-y-2">
				<label htmlFor="password" className="text-sm font-medium">
					Password
				</label>
				<Input id="password" type="password" placeholder="Enter your password" />
			</div>
		</div>
	),
};

export const WithError: Story = {
	render: () => (
		<div className="w-80 space-y-4">
			<div className="space-y-2">
				<label htmlFor="invalid-email" className="text-sm font-medium">
					Email
				</label>
				<Input
					id="invalid-email"
					type="email"
					placeholder="Enter your email"
					aria-invalid="true"
					defaultValue="invalid-email"
				/>
				<p className="text-sm text-destructive">Please enter a valid email address.</p>
			</div>
		</div>
	),
};

export const FileInput: Story = {
	render: () => (
		<div className="w-80 space-y-4">
			<div className="space-y-2">
				<label htmlFor="file" className="text-sm font-medium">
					Upload File
				</label>
				<Input id="file" type="file" />
			</div>
			<div className="space-y-2">
				<label htmlFor="multiple-files" className="text-sm font-medium">
					Upload Multiple Files
				</label>
				<Input id="multiple-files" type="file" multiple />
			</div>
		</div>
	),
};

export const Sizes: Story = {
	render: () => (
		<div className="w-80 space-y-4">
			<Input placeholder="Default size" />
			<Input placeholder="With custom width" className="w-48" />
			<Input placeholder="Full width input" className="w-full" />
		</div>
	),
};
