import type { Meta, StoryObj } from "@storybook/react";
import Badge from "./Badge";

const meta: Meta<typeof Badge> = {
	title: "Components/Badge",
	component: Badge,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
	argTypes: {
		variant: {
			control: { type: "select" },
			options: ["default", "secondary", "destructive", "outline"],
		},
		className: {
			control: { type: "text" },
		},
	},
	args: {
		children: "Badge",
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		variant: "default",
		children: "Default Badge",
	},
};

export const Variants: Story = {
	render: () => (
		<div className="flex flex-wrap gap-4">
			<Badge variant="default">Default</Badge>
			<Badge variant="secondary">Secondary</Badge>
			<Badge variant="destructive">Destructive</Badge>
			<Badge variant="outline">Outline</Badge>
		</div>
	),
};

export const WithIcons: Story = {
	render: () => (
		<div className="flex flex-wrap gap-4">
			<Badge variant="default">
				<svg
					className="h-3 w-3"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					aria-label="Check mark"
				>
					<title>Check mark</title>
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
				</svg>
				Verified
			</Badge>
			<Badge variant="secondary">
				<svg
					className="h-3 w-3"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					aria-label="Clock"
				>
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
				</svg>
				Pending
			</Badge>
			<Badge variant="destructive">
				<svg
					className="h-3 w-3"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					aria-label="Error"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M6 18L18 6M6 6l12 12"
					/>
				</svg>
				Error
			</Badge>
			<Badge variant="outline">
				<svg
					className="h-3 w-3"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					aria-label="Information"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
					/>
				</svg>
				Info
			</Badge>
		</div>
	),
};

export const Status: Story = {
	render: () => (
		<div className="flex flex-wrap gap-4">
			<Badge variant="default">Active</Badge>
			<Badge variant="secondary">Draft</Badge>
			<Badge variant="outline">Published</Badge>
			<Badge variant="destructive">Deleted</Badge>
		</div>
	),
};

export const Categories: Story = {
	render: () => (
		<div className="flex flex-wrap gap-2">
			<Badge variant="outline">React</Badge>
			<Badge variant="outline">TypeScript</Badge>
			<Badge variant="outline">Tailwind</Badge>
			<Badge variant="outline">Storybook</Badge>
			<Badge variant="outline">UI Components</Badge>
		</div>
	),
};

export const NumberBadges: Story = {
	render: () => (
		<div className="flex flex-wrap gap-4 items-center">
			<div className="flex items-center gap-2">
				<span>Notifications</span>
				<Badge variant="destructive">3</Badge>
			</div>
			<div className="flex items-center gap-2">
				<span>Messages</span>
				<Badge variant="default">12</Badge>
			</div>
			<div className="flex items-center gap-2">
				<span>Items in cart</span>
				<Badge variant="secondary">5</Badge>
			</div>
			<div className="flex items-center gap-2">
				<span>New features</span>
				<Badge variant="outline">2</Badge>
			</div>
		</div>
	),
};

export const Interactive: Story = {
	render: () => (
		<div className="space-y-4">
			<div>
				<h4 className="text-sm font-medium mb-2">Clickable badges (as links)</h4>
				<div className="flex flex-wrap gap-2">
					<a href="javascript:void(0)" className="no-underline">
						<Badge variant="default">Default Link</Badge>
					</a>
					<a href="javascript:void(0)" className="no-underline">
						<Badge variant="secondary">Secondary Link</Badge>
					</a>
					<a href="javascript:void(0)" className="no-underline">
						<Badge variant="outline">Outline Link</Badge>
					</a>
				</div>
			</div>

			<div>
				<h4 className="text-sm font-medium mb-2">Removable badges</h4>
				<div className="flex flex-wrap gap-2">
					<Badge variant="outline">
						JavaScript
						<button type="button" className="ml-1 hover:bg-destructive/10 rounded-full p-0.5">
							<svg
								className="h-2.5 w-2.5"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
								aria-label="Remove"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M6 18L18 6M6 6l12 12"
								/>
							</svg>
						</button>
					</Badge>
					<Badge variant="outline">
						Python
						<button type="button" className="ml-1 hover:bg-destructive/10 rounded-full p-0.5">
							<svg
								className="h-2.5 w-2.5"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
								aria-label="Remove"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M6 18L18 6M6 6l12 12"
								/>
							</svg>
						</button>
					</Badge>
					<Badge variant="outline">
						Go
						<button type="button" className="ml-1 hover:bg-destructive/10 rounded-full p-0.5">
							<svg
								className="h-2.5 w-2.5"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
								aria-label="Remove"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M6 18L18 6M6 6l12 12"
								/>
							</svg>
						</button>
					</Badge>
				</div>
			</div>
		</div>
	),
};

export const UserRoles: Story = {
	render: () => (
		<div className="space-y-4">
			<div className="flex items-center gap-3">
				<div className="w-8 h-8 bg-gray-300 rounded-full"></div>
				<div>
					<div className="flex items-center gap-2">
						<span className="font-medium">John Doe</span>
						<Badge variant="default">Admin</Badge>
					</div>
					<span className="text-sm text-gray-500">john@example.com</span>
				</div>
			</div>

			<div className="flex items-center gap-3">
				<div className="w-8 h-8 bg-gray-300 rounded-full"></div>
				<div>
					<div className="flex items-center gap-2">
						<span className="font-medium">Jane Smith</span>
						<Badge variant="secondary">Editor</Badge>
					</div>
					<span className="text-sm text-gray-500">jane@example.com</span>
				</div>
			</div>

			<div className="flex items-center gap-3">
				<div className="w-8 h-8 bg-gray-300 rounded-full"></div>
				<div>
					<div className="flex items-center gap-2">
						<span className="font-medium">Bob Johnson</span>
						<Badge variant="outline">Viewer</Badge>
					</div>
					<span className="text-sm text-gray-500">bob@example.com</span>
				</div>
			</div>
		</div>
	),
};
