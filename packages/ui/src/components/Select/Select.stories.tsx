import type { Meta, StoryObj } from "@storybook/react";
import Label from "../Label/Label";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectSeparator,
	SelectTrigger,
	SelectValue,
} from "./index";

const meta: Meta<typeof Select> = {
	title: "Components/Select",
	component: Select,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => (
		<Select>
			<SelectTrigger className="w-[180px]">
				<SelectValue placeholder="Select a fruit" />
			</SelectTrigger>
			<SelectContent>
				<SelectItem value="apple">Apple</SelectItem>
				<SelectItem value="banana">Banana</SelectItem>
				<SelectItem value="orange">Orange</SelectItem>
				<SelectItem value="grape">Grape</SelectItem>
			</SelectContent>
		</Select>
	),
};

export const WithLabel: Story = {
	render: () => (
		<div className="w-[180px] space-y-2">
			<Label htmlFor="fruit-select">Choose a fruit</Label>
			<Select>
				<SelectTrigger id="fruit-select">
					<SelectValue placeholder="Select a fruit" />
				</SelectTrigger>
				<SelectContent>
					<SelectItem value="apple">Apple</SelectItem>
					<SelectItem value="banana">Banana</SelectItem>
					<SelectItem value="orange">Orange</SelectItem>
					<SelectItem value="grape">Grape</SelectItem>
				</SelectContent>
			</Select>
		</div>
	),
};

export const WithGroups: Story = {
	render: () => (
		<Select>
			<SelectTrigger className="w-[200px]">
				<SelectValue placeholder="Select a food" />
			</SelectTrigger>
			<SelectContent>
				<SelectGroup>
					<SelectLabel>Fruits</SelectLabel>
					<SelectItem value="apple">Apple</SelectItem>
					<SelectItem value="banana">Banana</SelectItem>
					<SelectItem value="orange">Orange</SelectItem>
				</SelectGroup>
				<SelectSeparator />
				<SelectGroup>
					<SelectLabel>Vegetables</SelectLabel>
					<SelectItem value="carrot">Carrot</SelectItem>
					<SelectItem value="broccoli">Broccoli</SelectItem>
					<SelectItem value="spinach">Spinach</SelectItem>
				</SelectGroup>
				<SelectSeparator />
				<SelectGroup>
					<SelectLabel>Grains</SelectLabel>
					<SelectItem value="rice">Rice</SelectItem>
					<SelectItem value="wheat">Wheat</SelectItem>
					<SelectItem value="oats">Oats</SelectItem>
				</SelectGroup>
			</SelectContent>
		</Select>
	),
};

export const Countries: Story = {
	render: () => (
		<Select>
			<SelectTrigger className="w-[250px]">
				<SelectValue placeholder="Select a country" />
			</SelectTrigger>
			<SelectContent>
				<SelectGroup>
					<SelectLabel>North America</SelectLabel>
					<SelectItem value="us">United States</SelectItem>
					<SelectItem value="ca">Canada</SelectItem>
					<SelectItem value="mx">Mexico</SelectItem>
				</SelectGroup>
				<SelectSeparator />
				<SelectGroup>
					<SelectLabel>Europe</SelectLabel>
					<SelectItem value="uk">United Kingdom</SelectItem>
					<SelectItem value="fr">France</SelectItem>
					<SelectItem value="de">Germany</SelectItem>
					<SelectItem value="it">Italy</SelectItem>
					<SelectItem value="es">Spain</SelectItem>
				</SelectGroup>
				<SelectSeparator />
				<SelectGroup>
					<SelectLabel>Asia</SelectLabel>
					<SelectItem value="jp">Japan</SelectItem>
					<SelectItem value="cn">China</SelectItem>
					<SelectItem value="in">India</SelectItem>
					<SelectItem value="kr">South Korea</SelectItem>
				</SelectGroup>
			</SelectContent>
		</Select>
	),
};

export const FormExample: Story = {
	render: () => (
		<form className="w-80 space-y-6">
			<div className="space-y-2">
				<Label htmlFor="country-select">Country</Label>
				<Select>
					<SelectTrigger id="country-select">
						<SelectValue placeholder="Select your country" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="us">United States</SelectItem>
						<SelectItem value="ca">Canada</SelectItem>
						<SelectItem value="uk">United Kingdom</SelectItem>
						<SelectItem value="au">Australia</SelectItem>
					</SelectContent>
				</Select>
			</div>

			<div className="space-y-2">
				<Label htmlFor="timezone-select">Timezone</Label>
				<Select>
					<SelectTrigger id="timezone-select">
						<SelectValue placeholder="Select timezone" />
					</SelectTrigger>
					<SelectContent>
						<SelectGroup>
							<SelectLabel>Americas</SelectLabel>
							<SelectItem value="est">Eastern Time (EST)</SelectItem>
							<SelectItem value="cst">Central Time (CST)</SelectItem>
							<SelectItem value="mst">Mountain Time (MST)</SelectItem>
							<SelectItem value="pst">Pacific Time (PST)</SelectItem>
						</SelectGroup>
						<SelectSeparator />
						<SelectGroup>
							<SelectLabel>Europe</SelectLabel>
							<SelectItem value="gmt">Greenwich Mean Time (GMT)</SelectItem>
							<SelectItem value="cet">Central European Time (CET)</SelectItem>
							<SelectItem value="eet">Eastern European Time (EET)</SelectItem>
						</SelectGroup>
					</SelectContent>
				</Select>
			</div>

			<div className="space-y-2">
				<Label htmlFor="language-select">Language</Label>
				<Select>
					<SelectTrigger id="language-select">
						<SelectValue placeholder="Select language" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="en">English</SelectItem>
						<SelectItem value="es">Spanish</SelectItem>
						<SelectItem value="fr">French</SelectItem>
						<SelectItem value="de">German</SelectItem>
						<SelectItem value="it">Italian</SelectItem>
						<SelectItem value="pt">Portuguese</SelectItem>
					</SelectContent>
				</Select>
			</div>

			<button
				type="submit"
				className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
			>
				Save Preferences
			</button>
		</form>
	),
};

export const Status: Story = {
	render: () => (
		<Select defaultValue="in-progress">
			<SelectTrigger className="w-[200px]">
				<SelectValue />
			</SelectTrigger>
			<SelectContent>
				<SelectItem value="todo">
					<div className="flex items-center gap-2">
						<div className="w-2 h-2 bg-gray-400 rounded-full"></div>
						To Do
					</div>
				</SelectItem>
				<SelectItem value="in-progress">
					<div className="flex items-center gap-2">
						<div className="w-2 h-2 bg-blue-500 rounded-full"></div>
						In Progress
					</div>
				</SelectItem>
				<SelectItem value="review">
					<div className="flex items-center gap-2">
						<div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
						Under Review
					</div>
				</SelectItem>
				<SelectItem value="done">
					<div className="flex items-center gap-2">
						<div className="w-2 h-2 bg-green-500 rounded-full"></div>
						Completed
					</div>
				</SelectItem>
			</SelectContent>
		</Select>
	),
};

export const Priority: Story = {
	render: () => (
		<Select>
			<SelectTrigger className="w-[180px]">
				<SelectValue placeholder="Set priority" />
			</SelectTrigger>
			<SelectContent>
				<SelectItem value="low">
					<div className="flex items-center gap-2">
						<div className="w-2 h-2 bg-green-500 rounded-full"></div>
						Low Priority
					</div>
				</SelectItem>
				<SelectItem value="medium">
					<div className="flex items-center gap-2">
						<div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
						Medium Priority
					</div>
				</SelectItem>
				<SelectItem value="high">
					<div className="flex items-center gap-2">
						<div className="w-2 h-2 bg-red-500 rounded-full"></div>
						High Priority
					</div>
				</SelectItem>
				<SelectItem value="urgent">
					<div className="flex items-center gap-2">
						<div className="w-2 h-2 bg-red-700 rounded-full animate-pulse"></div>
						Urgent
					</div>
				</SelectItem>
			</SelectContent>
		</Select>
	),
};

export const UserRoles: Story = {
	render: () => (
		<Select>
			<SelectTrigger className="w-[200px]">
				<SelectValue placeholder="Select role" />
			</SelectTrigger>
			<SelectContent>
				<SelectGroup>
					<SelectLabel>Administration</SelectLabel>
					<SelectItem value="admin">Administrator</SelectItem>
					<SelectItem value="moderator">Moderator</SelectItem>
				</SelectGroup>
				<SelectSeparator />
				<SelectGroup>
					<SelectLabel>Users</SelectLabel>
					<SelectItem value="editor">Editor</SelectItem>
					<SelectItem value="author">Author</SelectItem>
					<SelectItem value="contributor">Contributor</SelectItem>
					<SelectItem value="viewer">Viewer</SelectItem>
				</SelectGroup>
				<SelectSeparator />
				<SelectGroup>
					<SelectLabel>Guests</SelectLabel>
					<SelectItem value="guest">Guest User</SelectItem>
					<SelectItem value="anonymous">Anonymous</SelectItem>
				</SelectGroup>
			</SelectContent>
		</Select>
	),
};

export const Disabled: Story = {
	render: () => (
		<div className="space-y-4">
			<div className="space-y-2">
				<Label>Normal Select</Label>
				<Select>
					<SelectTrigger className="w-[200px]">
						<SelectValue placeholder="Select an option" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="option1">Option 1</SelectItem>
						<SelectItem value="option2">Option 2</SelectItem>
						<SelectItem value="option3">Option 3</SelectItem>
					</SelectContent>
				</Select>
			</div>

			<div className="space-y-2">
				<Label>Disabled Select</Label>
				<Select disabled>
					<SelectTrigger className="w-[200px]">
						<SelectValue placeholder="Disabled select" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="option1">Option 1</SelectItem>
						<SelectItem value="option2">Option 2</SelectItem>
						<SelectItem value="option3">Option 3</SelectItem>
					</SelectContent>
				</Select>
			</div>
		</div>
	),
};
