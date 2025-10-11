import type { Meta, StoryObj } from "@storybook/react";
import Button from "../Button/Button";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "./index";

const meta: Meta<typeof Card> = {
	title: "Components/Card",
	component: Card,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
	argTypes: {
		className: {
			control: { type: "text" },
		},
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => (
		<Card className="w-96">
			<CardHeader>
				<CardTitle>Card Title</CardTitle>
				<CardDescription>This is a simple card with a title and description.</CardDescription>
			</CardHeader>
			<CardContent>
				<p>This is the main content area of the card.</p>
			</CardContent>
		</Card>
	),
};

export const WithFooter: Story = {
	render: () => (
		<Card className="w-96">
			<CardHeader>
				<CardTitle>Project Status</CardTitle>
				<CardDescription>Track the progress of your current project.</CardDescription>
			</CardHeader>
			<CardContent>
				<p>Your project is 75% complete. Great progress!</p>
			</CardContent>
			<CardFooter>
				<Button>Continue Working</Button>
				<Button variant="outline">View Details</Button>
			</CardFooter>
		</Card>
	),
};

export const WithActions: Story = {
	render: () => (
		<Card className="w-96">
			<CardHeader>
				<CardTitle>Notification Settings</CardTitle>
				<CardDescription>Manage your notification preferences.</CardDescription>
				<CardAction>
					<Button size="sm" variant="ghost">
						<svg
							className="h-4 w-4"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							aria-label="Close"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M6 18L18 6M6 6l12 12"
							/>
						</svg>
					</Button>
				</CardAction>
			</CardHeader>
			<CardContent>
				<div className="space-y-3">
					<div className="flex items-center justify-between">
						<span>Email notifications</span>
						<input type="checkbox" defaultChecked />
					</div>
					<div className="flex items-center justify-between">
						<span>Push notifications</span>
						<input type="checkbox" />
					</div>
				</div>
			</CardContent>
		</Card>
	),
};

export const ContentOnly: Story = {
	render: () => (
		<Card className="w-96">
			<CardContent>
				<div className="text-center py-8">
					<h3 className="text-lg font-semibold mb-2">Simple Content Card</h3>
					<p className="text-muted-foreground">
						This card only contains content without header or footer.
					</p>
				</div>
			</CardContent>
		</Card>
	),
};

export const MultipleCards: Story = {
	render: () => (
		<div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl">
			<Card>
				<CardHeader>
					<CardTitle>Analytics</CardTitle>
					<CardDescription>View your site analytics</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="text-2xl font-bold">2,345</div>
					<p className="text-muted-foreground">+20.1% from last month</p>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Revenue</CardTitle>
					<CardDescription>Total revenue this month</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="text-2xl font-bold">$15,231</div>
					<p className="text-muted-foreground">+12.5% from last month</p>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Users</CardTitle>
					<CardDescription>Active users today</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="text-2xl font-bold">1,234</div>
					<p className="text-muted-foreground">+8.2% from yesterday</p>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Orders</CardTitle>
					<CardDescription>Orders this week</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="text-2xl font-bold">89</div>
					<p className="text-muted-foreground">+3.1% from last week</p>
				</CardContent>
				<CardFooter>
					<Button size="sm" variant="outline" className="w-full">
						View All Orders
					</Button>
				</CardFooter>
			</Card>
		</div>
	),
};

export const LongContent: Story = {
	render: () => (
		<Card className="w-96">
			<CardHeader>
				<CardTitle>Terms of Service</CardTitle>
				<CardDescription>Please read our terms carefully</CardDescription>
			</CardHeader>
			<CardContent className="max-h-64 overflow-y-auto">
				<div className="space-y-4 text-sm">
					<p>
						Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
						incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
						exercitation ullamco laboris.
					</p>
					<p>
						Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
						nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
						officia deserunt mollit anim id est laborum.
					</p>
					<p>
						Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
						laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi
						architecto beatae vitae dicta sunt explicabo.
					</p>
					<p>
						Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia
						consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
					</p>
				</div>
			</CardContent>
			<CardFooter>
				<Button variant="outline" className="w-full">
					I Agree
				</Button>
			</CardFooter>
		</Card>
	),
};
