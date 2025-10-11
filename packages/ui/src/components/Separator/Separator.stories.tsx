import type { Meta, StoryObj } from "@storybook/react";
import Separator from "./Separator";

const meta: Meta<typeof Separator> = {
	title: "Components/Separator",
	component: Separator,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
	argTypes: {
		orientation: {
			control: { type: "select" },
			options: ["horizontal", "vertical"],
		},
		decorative: {
			control: { type: "boolean" },
		},
		className: {
			control: { type: "text" },
		},
	},
	args: {
		orientation: "horizontal",
		decorative: true,
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: (args) => (
		<div className="w-96">
			<div className="space-y-1">
				<h4 className="text-sm font-medium leading-none">Radix Primitives</h4>
				<p className="text-sm text-muted-foreground">An open-source UI component library.</p>
			</div>
			<Separator {...args} className="my-4" />
			<div className="flex h-5 items-center space-x-4 text-sm">
				<div>Blog</div>
				<Separator orientation="vertical" />
				<div>Docs</div>
				<Separator orientation="vertical" />
				<div>Source</div>
			</div>
		</div>
	),
};

export const Horizontal: Story = {
	render: () => (
		<div className="w-96 space-y-4">
			<div>
				<h3 className="text-lg font-semibold">Section 1</h3>
				<p className="text-sm text-muted-foreground">This is the first section of content.</p>
			</div>

			<Separator />

			<div>
				<h3 className="text-lg font-semibold">Section 2</h3>
				<p className="text-sm text-muted-foreground">This is the second section of content.</p>
			</div>

			<Separator />

			<div>
				<h3 className="text-lg font-semibold">Section 3</h3>
				<p className="text-sm text-muted-foreground">This is the third section of content.</p>
			</div>
		</div>
	),
};

export const Vertical: Story = {
	render: () => (
		<div className="flex h-32 items-center space-x-4">
			<div className="text-center">
				<div className="text-2xl font-bold">123</div>
				<div className="text-sm text-muted-foreground">Users</div>
			</div>

			<Separator orientation="vertical" />

			<div className="text-center">
				<div className="text-2xl font-bold">456</div>
				<div className="text-sm text-muted-foreground">Orders</div>
			</div>

			<Separator orientation="vertical" />

			<div className="text-center">
				<div className="text-2xl font-bold">789</div>
				<div className="text-sm text-muted-foreground">Revenue</div>
			</div>
		</div>
	),
};

export const InNavigation: Story = {
	render: () => (
		<nav className="flex items-center space-x-4 text-sm">
			<a href="#" className="font-medium">
				Home
			</a>
			<Separator orientation="vertical" className="h-4" />
			<a href="#" className="text-muted-foreground hover:text-foreground">
				Products
			</a>
			<Separator orientation="vertical" className="h-4" />
			<a href="#" className="text-muted-foreground hover:text-foreground">
				About
			</a>
			<Separator orientation="vertical" className="h-4" />
			<a href="#" className="text-muted-foreground hover:text-foreground">
				Contact
			</a>
		</nav>
	),
};

export const InCards: Story = {
	render: () => (
		<div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl">
			<div className="border rounded-lg p-6 space-y-4">
				<div>
					<h3 className="font-semibold">Project Alpha</h3>
					<p className="text-sm text-muted-foreground">Frontend development project</p>
				</div>

				<Separator />

				<div className="flex justify-between items-center text-sm">
					<span>Progress</span>
					<span className="font-medium">75%</span>
				</div>

				<div className="flex justify-between items-center text-sm">
					<span>Due Date</span>
					<span className="font-medium">Dec 15, 2024</span>
				</div>
			</div>

			<div className="border rounded-lg p-6 space-y-4">
				<div>
					<h3 className="font-semibold">Project Beta</h3>
					<p className="text-sm text-muted-foreground">Backend API development</p>
				</div>

				<Separator />

				<div className="flex justify-between items-center text-sm">
					<span>Progress</span>
					<span className="font-medium">45%</span>
				</div>

				<div className="flex justify-between items-center text-sm">
					<span>Due Date</span>
					<span className="font-medium">Jan 20, 2025</span>
				</div>
			</div>
		</div>
	),
};

export const InSidebar: Story = {
	render: () => (
		<div className="flex w-full max-w-4xl h-64 border rounded-lg">
			<div className="w-64 p-4 space-y-2">
				<div className="space-y-1">
					<h4 className="text-sm font-medium">Navigation</h4>
					<div className="space-y-1">
						<a href="#" className="block text-sm hover:text-foreground">
							Dashboard
						</a>
						<a href="#" className="block text-sm text-muted-foreground hover:text-foreground">
							Projects
						</a>
						<a href="#" className="block text-sm text-muted-foreground hover:text-foreground">
							Tasks
						</a>
					</div>
				</div>

				<Separator />

				<div className="space-y-1">
					<h4 className="text-sm font-medium">Settings</h4>
					<div className="space-y-1">
						<a href="#" className="block text-sm text-muted-foreground hover:text-foreground">
							Profile
						</a>
						<a href="#" className="block text-sm text-muted-foreground hover:text-foreground">
							Preferences
						</a>
						<a href="#" className="block text-sm text-muted-foreground hover:text-foreground">
							Billing
						</a>
					</div>
				</div>
			</div>

			<Separator orientation="vertical" />

			<div className="flex-1 p-4">
				<h2 className="text-xl font-semibold mb-4">Main Content</h2>
				<p className="text-muted-foreground">
					This is the main content area separated from the sidebar.
				</p>
			</div>
		</div>
	),
};

export const InList: Story = {
	render: () => (
		<div className="w-96 border rounded-lg divide-y">
			<div className="p-4">
				<div className="flex items-center justify-between">
					<div>
						<h4 className="font-medium">Notification 1</h4>
						<p className="text-sm text-muted-foreground">You have a new message</p>
					</div>
					<span className="text-xs text-muted-foreground">2 min ago</span>
				</div>
			</div>

			<div className="p-4">
				<div className="flex items-center justify-between">
					<div>
						<h4 className="font-medium">Notification 2</h4>
						<p className="text-sm text-muted-foreground">Your order has been shipped</p>
					</div>
					<span className="text-xs text-muted-foreground">1 hour ago</span>
				</div>
			</div>

			<div className="p-4">
				<div className="flex items-center justify-between">
					<div>
						<h4 className="font-medium">Notification 3</h4>
						<p className="text-sm text-muted-foreground">Weekly report is ready</p>
					</div>
					<span className="text-xs text-muted-foreground">1 day ago</span>
				</div>
			</div>
		</div>
	),
};
