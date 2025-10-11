import type { Meta, StoryObj } from "@storybook/react";
import Input from "../Input/Input";
import Label from "./Label";

const meta: Meta<typeof Label> = {
	title: "Components/Label",
	component: Label,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
	argTypes: {
		className: {
			control: { type: "text" },
		},
	},
	args: {
		children: "Label text",
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		children: "Default Label",
	},
};

export const WithInput: Story = {
	render: () => (
		<div className="space-y-2 w-80">
			<Label htmlFor="email">Email Address</Label>
			<Input id="email" type="email" placeholder="Enter your email" />
		</div>
	),
};

export const WithCheckbox: Story = {
	render: () => (
		<div className="flex items-center space-x-2">
			<input type="checkbox" id="terms" className="h-4 w-4" />
			<Label htmlFor="terms">I agree to the terms and conditions</Label>
		</div>
	),
};

export const WithRadio: Story = {
	render: () => (
		<div className="space-y-3">
			<div className="flex items-center space-x-2">
				<input type="radio" id="option1" name="options" className="h-4 w-4" />
				<Label htmlFor="option1">Option 1</Label>
			</div>
			<div className="flex items-center space-x-2">
				<input type="radio" id="option2" name="options" className="h-4 w-4" />
				<Label htmlFor="option2">Option 2</Label>
			</div>
			<div className="flex items-center space-x-2">
				<input type="radio" id="option3" name="options" className="h-4 w-4" />
				<Label htmlFor="option3">Option 3</Label>
			</div>
		</div>
	),
};

export const WithTextarea: Story = {
	render: () => (
		<div className="space-y-2 w-80">
			<Label htmlFor="message">Message</Label>
			<textarea
				id="message"
				placeholder="Enter your message"
				className="w-full min-h-[80px] px-3 py-2 text-sm border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
			/>
		</div>
	),
};

export const WithSelect: Story = {
	render: () => (
		<div className="space-y-2 w-80">
			<Label htmlFor="country">Country</Label>
			<select
				id="country"
				className="w-full px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
			>
				<option value="">Select a country</option>
				<option value="us">United States</option>
				<option value="ca">Canada</option>
				<option value="uk">United Kingdom</option>
				<option value="au">Australia</option>
			</select>
		</div>
	),
};

export const Required: Story = {
	render: () => (
		<div className="space-y-2 w-80">
			<Label htmlFor="required-field">
				Required Field
				<span className="text-red-500 ml-1">*</span>
			</Label>
			<Input id="required-field" required placeholder="This field is required" />
		</div>
	),
};

export const Disabled: Story = {
	render: () => (
		<div className="space-y-4 w-80">
			<div className="space-y-2">
				<Label htmlFor="disabled-input">Disabled Input</Label>
				<Input id="disabled-input" disabled placeholder="Disabled input" />
			</div>
			<div className="flex items-center space-x-2">
				<input type="checkbox" id="disabled-checkbox" disabled className="h-4 w-4" />
				<Label htmlFor="disabled-checkbox">Disabled checkbox option</Label>
			</div>
		</div>
	),
};

export const FormExample: Story = {
	render: () => (
		<form className="space-y-6 w-80">
			<div className="space-y-2">
				<Label htmlFor="first-name">
					First Name
					<span className="text-red-500 ml-1">*</span>
				</Label>
				<Input id="first-name" required placeholder="Enter your first name" />
			</div>

			<div className="space-y-2">
				<Label htmlFor="last-name">
					Last Name
					<span className="text-red-500 ml-1">*</span>
				</Label>
				<Input id="last-name" required placeholder="Enter your last name" />
			</div>

			<div className="space-y-2">
				<Label htmlFor="bio">Bio</Label>
				<textarea
					id="bio"
					placeholder="Tell us about yourself"
					className="w-full min-h-[100px] px-3 py-2 text-sm border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
				/>
			</div>

			<div className="flex items-center space-x-2">
				<input type="checkbox" id="newsletter" className="h-4 w-4" />
				<Label htmlFor="newsletter">Subscribe to newsletter</Label>
			</div>
		</form>
	),
};
