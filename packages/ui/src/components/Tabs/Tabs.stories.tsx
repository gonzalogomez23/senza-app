import type { Meta, StoryObj } from "@storybook/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/components/Tabs";

const meta: Meta<typeof Tabs> = {
	title: "Components/Tabs",
	component: Tabs,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
	argTypes: {
		defaultValue: {
			control: "text",
			description: "The default active tab",
		},
		orientation: {
			control: { type: "select" },
			options: ["horizontal", "vertical"],
			description: "The orientation of the tabs",
		},
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		defaultValue: "account",
	},
	render: (args) => (
		<Tabs {...args} className="w-[400px]">
			<TabsList className="grid w-full grid-cols-2">
				<TabsTrigger value="account">Account</TabsTrigger>
				<TabsTrigger value="password">Password</TabsTrigger>
			</TabsList>
			<TabsContent value="account" className="space-y-4">
				<div className="space-y-2">
					<h3 className="text-lg font-medium">Account Settings</h3>
					<p className="text-sm text-muted-foreground">
						Make changes to your account here. Click save when you're done.
					</p>
				</div>
			</TabsContent>
			<TabsContent value="password" className="space-y-4">
				<div className="space-y-2">
					<h3 className="text-lg font-medium">Password</h3>
					<p className="text-sm text-muted-foreground">
						Change your password here. After saving, you'll be logged out.
					</p>
				</div>
			</TabsContent>
		</Tabs>
	),
};

export const WithThreeTabs: Story = {
	args: {
		defaultValue: "overview",
	},
	render: (args) => (
		<Tabs {...args} className="w-[500px]">
			<TabsList className="grid w-full grid-cols-3">
				<TabsTrigger value="overview">Overview</TabsTrigger>
				<TabsTrigger value="analytics">Analytics</TabsTrigger>
				<TabsTrigger value="settings">Settings</TabsTrigger>
			</TabsList>
			<TabsContent value="overview" className="space-y-4">
				<div className="space-y-2">
					<h3 className="text-lg font-medium">Overview</h3>
					<p className="text-sm text-muted-foreground">
						View your project overview and recent activity.
					</p>
				</div>
			</TabsContent>
			<TabsContent value="analytics" className="space-y-4">
				<div className="space-y-2">
					<h3 className="text-lg font-medium">Analytics</h3>
					<p className="text-sm text-muted-foreground">
						Track your performance with detailed analytics.
					</p>
				</div>
			</TabsContent>
			<TabsContent value="settings" className="space-y-4">
				<div className="space-y-2">
					<h3 className="text-lg font-medium">Settings</h3>
					<p className="text-sm text-muted-foreground">
						Configure your project settings and preferences.
					</p>
				</div>
			</TabsContent>
		</Tabs>
	),
};

export const CompactTabs: Story = {
	args: {
		defaultValue: "home",
	},
	render: (args) => (
		<Tabs {...args} className="w-[300px]">
			<TabsList>
				<TabsTrigger value="home">Home</TabsTrigger>
				<TabsTrigger value="about">About</TabsTrigger>
				<TabsTrigger value="contact">Contact</TabsTrigger>
			</TabsList>
			<TabsContent value="home" className="mt-4">
				<div className="rounded-lg border p-4">
					<h4 className="font-semibold">Welcome Home</h4>
					<p className="text-sm text-muted-foreground mt-2">This is your home dashboard.</p>
				</div>
			</TabsContent>
			<TabsContent value="about" className="mt-4">
				<div className="rounded-lg border p-4">
					<h4 className="font-semibold">About Us</h4>
					<p className="text-sm text-muted-foreground mt-2">
						Learn more about our company and mission.
					</p>
				</div>
			</TabsContent>
			<TabsContent value="contact" className="mt-4">
				<div className="rounded-lg border p-4">
					<h4 className="font-semibold">Contact Information</h4>
					<p className="text-sm text-muted-foreground mt-2">Get in touch with our team.</p>
				</div>
			</TabsContent>
		</Tabs>
	),
};

export const WithDisabledTab: Story = {
	args: {
		defaultValue: "available",
	},
	render: (args) => (
		<Tabs {...args} className="w-[400px]">
			<TabsList className="grid w-full grid-cols-3">
				<TabsTrigger value="available">Available</TabsTrigger>
				<TabsTrigger value="pending">Pending</TabsTrigger>
				<TabsTrigger value="disabled" disabled>
					Disabled
				</TabsTrigger>
			</TabsList>
			<TabsContent value="available" className="space-y-4">
				<div className="space-y-2">
					<h3 className="text-lg font-medium">Available Items</h3>
					<p className="text-sm text-muted-foreground">
						Items that are currently available for use.
					</p>
				</div>
			</TabsContent>
			<TabsContent value="pending" className="space-y-4">
				<div className="space-y-2">
					<h3 className="text-lg font-medium">Pending Items</h3>
					<p className="text-sm text-muted-foreground">
						Items that are pending approval or processing.
					</p>
				</div>
			</TabsContent>
		</Tabs>
	),
};

export const FullWidthTabs: Story = {
	args: {
		defaultValue: "dashboard",
	},
	render: (args) => (
		<div className="w-full max-w-4xl">
			<Tabs {...args}>
				<TabsList className="grid w-full grid-cols-4">
					<TabsTrigger value="dashboard">Dashboard</TabsTrigger>
					<TabsTrigger value="projects">Projects</TabsTrigger>
					<TabsTrigger value="team">Team</TabsTrigger>
					<TabsTrigger value="reports">Reports</TabsTrigger>
				</TabsList>
				<TabsContent value="dashboard" className="space-y-4 mt-6">
					<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
						<div className="rounded-lg border p-4">
							<h4 className="font-semibold">Total Users</h4>
							<p className="text-2xl font-bold">1,234</p>
						</div>
						<div className="rounded-lg border p-4">
							<h4 className="font-semibold">Active Projects</h4>
							<p className="text-2xl font-bold">12</p>
						</div>
						<div className="rounded-lg border p-4">
							<h4 className="font-semibold">Revenue</h4>
							<p className="text-2xl font-bold">$45,231</p>
						</div>
						<div className="rounded-lg border p-4">
							<h4 className="font-semibold">Growth</h4>
							<p className="text-2xl font-bold">+12.5%</p>
						</div>
					</div>
				</TabsContent>
				<TabsContent value="projects" className="space-y-4 mt-6">
					<div className="space-y-2">
						<h3 className="text-lg font-medium">Projects</h3>
						<p className="text-sm text-muted-foreground">
							Manage your projects and track their progress.
						</p>
					</div>
				</TabsContent>
				<TabsContent value="team" className="space-y-4 mt-6">
					<div className="space-y-2">
						<h3 className="text-lg font-medium">Team</h3>
						<p className="text-sm text-muted-foreground">View and manage your team members.</p>
					</div>
				</TabsContent>
				<TabsContent value="reports" className="space-y-4 mt-6">
					<div className="space-y-2">
						<h3 className="text-lg font-medium">Reports</h3>
						<p className="text-sm text-muted-foreground">Generate and view detailed reports.</p>
					</div>
				</TabsContent>
			</Tabs>
		</div>
	),
};
