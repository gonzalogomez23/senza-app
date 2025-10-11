import type { Meta, StoryObj } from "@storybook/react";
import Label from "../Label/Label";
import { Checkbox } from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
	title: "Components/Checkbox",
	component: Checkbox,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
	argTypes: {
		checked: {
			control: { type: "boolean" },
		},
		disabled: {
			control: { type: "boolean" },
		},
		className: {
			control: { type: "text" },
		},
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		id: "default-checkbox",
	},
	render: (args) => (
		<div className="flex items-center space-x-2">
			<Checkbox {...args} />
			<Label htmlFor="default-checkbox">Default checkbox</Label>
		</div>
	),
};

export const States: Story = {
	render: () => (
		<div className="space-y-4">
			<div className="flex items-center space-x-2">
				<Checkbox id="unchecked" />
				<Label htmlFor="unchecked">Unchecked</Label>
			</div>

			<div className="flex items-center space-x-2">
				<Checkbox id="checked" defaultChecked />
				<Label htmlFor="checked">Checked</Label>
			</div>

			<div className="flex items-center space-x-2">
				<Checkbox id="disabled-unchecked" disabled />
				<Label htmlFor="disabled-unchecked">Disabled (unchecked)</Label>
			</div>

			<div className="flex items-center space-x-2">
				<Checkbox id="disabled-checked" disabled defaultChecked />
				<Label htmlFor="disabled-checked">Disabled (checked)</Label>
			</div>
		</div>
	),
};

export const WithError: Story = {
	render: () => (
		<div className="space-y-2">
			<div className="flex items-center space-x-2">
				<Checkbox id="error-checkbox" aria-invalid="true" />
				<Label htmlFor="error-checkbox">I agree to the terms and conditions</Label>
			</div>
			<p className="text-sm text-destructive ml-6">
				You must agree to the terms and conditions to continue.
			</p>
		</div>
	),
};

export const FormExample: Story = {
	render: () => (
		<form className="space-y-6 w-80">
			<div>
				<h3 className="text-lg font-semibold mb-4">Account Preferences</h3>

				<div className="space-y-3">
					<div className="flex items-center space-x-2">
						<Checkbox id="newsletter" defaultChecked />
						<Label htmlFor="newsletter">Subscribe to newsletter</Label>
					</div>

					<div className="flex items-center space-x-2">
						<Checkbox id="marketing" />
						<Label htmlFor="marketing">Receive marketing emails</Label>
					</div>

					<div className="flex items-center space-x-2">
						<Checkbox id="notifications" defaultChecked />
						<Label htmlFor="notifications">Enable push notifications</Label>
					</div>

					<div className="flex items-center space-x-2">
						<Checkbox id="analytics" />
						<Label htmlFor="analytics">Share usage analytics</Label>
					</div>
				</div>
			</div>

			<div className="border-t pt-4">
				<div className="flex items-start space-x-2">
					<Checkbox id="terms" required />
					<Label htmlFor="terms" className="leading-relaxed">
						I agree to the{" "}
						<a href="#" className="text-blue-600 hover:underline">
							Terms of Service
						</a>{" "}
						and{" "}
						<a href="#" className="text-blue-600 hover:underline">
							Privacy Policy
						</a>
					</Label>
				</div>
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

export const TodoList: Story = {
	render: () => (
		<div className="w-80">
			<h3 className="text-lg font-semibold mb-4">Todo List</h3>
			<div className="space-y-3">
				<div className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-50">
					<Checkbox id="task1" defaultChecked />
					<Label htmlFor="task1" className="line-through text-gray-500">
						Complete project proposal
					</Label>
				</div>

				<div className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-50">
					<Checkbox id="task2" defaultChecked />
					<Label htmlFor="task2" className="line-through text-gray-500">
						Review design mockups
					</Label>
				</div>

				<div className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-50">
					<Checkbox id="task3" />
					<Label htmlFor="task3">Schedule team meeting</Label>
				</div>

				<div className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-50">
					<Checkbox id="task4" />
					<Label htmlFor="task4">Update documentation</Label>
				</div>

				<div className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-50">
					<Checkbox id="task5" />
					<Label htmlFor="task5">Prepare presentation slides</Label>
				</div>
			</div>
		</div>
	),
};

export const Settings: Story = {
	render: () => (
		<div className="w-96 space-y-6">
			<div>
				<h3 className="text-lg font-semibold mb-4">Privacy Settings</h3>
				<div className="space-y-4">
					<div>
						<div className="flex items-center space-x-2 mb-2">
							<Checkbox id="profile-visible" defaultChecked />
							<Label htmlFor="profile-visible" className="font-medium">
								Make profile visible to public
							</Label>
						</div>
						<p className="text-sm text-gray-600 ml-6">
							Allow other users to view your profile and activity.
						</p>
					</div>

					<div>
						<div className="flex items-center space-x-2 mb-2">
							<Checkbox id="search-engines" />
							<Label htmlFor="search-engines" className="font-medium">
								Allow search engines to index profile
							</Label>
						</div>
						<p className="text-sm text-gray-600 ml-6">
							Your profile may appear in search engine results.
						</p>
					</div>

					<div>
						<div className="flex items-center space-x-2 mb-2">
							<Checkbox id="activity-status" defaultChecked />
							<Label htmlFor="activity-status" className="font-medium">
								Show activity status
							</Label>
						</div>
						<p className="text-sm text-gray-600 ml-6">
							Let others see when you're online or last active.
						</p>
					</div>
				</div>
			</div>

			<div>
				<h3 className="text-lg font-semibold mb-4">Notification Settings</h3>
				<div className="space-y-4">
					<div>
						<div className="flex items-center space-x-2 mb-2">
							<Checkbox id="email-notifications" defaultChecked />
							<Label htmlFor="email-notifications" className="font-medium">
								Email notifications
							</Label>
						</div>
						<p className="text-sm text-gray-600 ml-6">
							Receive notifications via email about important updates.
						</p>
					</div>

					<div>
						<div className="flex items-center space-x-2 mb-2">
							<Checkbox id="push-notifications" />
							<Label htmlFor="push-notifications" className="font-medium">
								Push notifications
							</Label>
						</div>
						<p className="text-sm text-gray-600 ml-6">Get instant notifications on your device.</p>
					</div>
				</div>
			</div>
		</div>
	),
};

export const Survey: Story = {
	render: () => (
		<div className="w-96">
			<h3 className="text-lg font-semibold mb-4">User Feedback Survey</h3>
			<form className="space-y-6">
				<div>
					<p className="font-medium mb-3">
						Which features do you use most? (Select all that apply)
					</p>
					<div className="space-y-2">
						<div className="flex items-center space-x-2">
							<Checkbox id="dashboard" defaultChecked />
							<Label htmlFor="dashboard">Dashboard</Label>
						</div>
						<div className="flex items-center space-x-2">
							<Checkbox id="reports" defaultChecked />
							<Label htmlFor="reports">Reports & Analytics</Label>
						</div>
						<div className="flex items-center space-x-2">
							<Checkbox id="team-collaboration" />
							<Label htmlFor="team-collaboration">Team Collaboration</Label>
						</div>
						<div className="flex items-center space-x-2">
							<Checkbox id="integrations" />
							<Label htmlFor="integrations">Third-party Integrations</Label>
						</div>
						<div className="flex items-center space-x-2">
							<Checkbox id="mobile-app" defaultChecked />
							<Label htmlFor="mobile-app">Mobile App</Label>
						</div>
					</div>
				</div>

				<div>
					<p className="font-medium mb-3">What improvements would you like to see?</p>
					<div className="space-y-2">
						<div className="flex items-center space-x-2">
							<Checkbox id="better-performance" defaultChecked />
							<Label htmlFor="better-performance">Better performance</Label>
						</div>
						<div className="flex items-center space-x-2">
							<Checkbox id="more-integrations" />
							<Label htmlFor="more-integrations">More integrations</Label>
						</div>
						<div className="flex items-center space-x-2">
							<Checkbox id="improved-ui" defaultChecked />
							<Label htmlFor="improved-ui">Improved user interface</Label>
						</div>
						<div className="flex items-center space-x-2">
							<Checkbox id="better-support" />
							<Label htmlFor="better-support">Better customer support</Label>
						</div>
					</div>
				</div>

				<button
					type="submit"
					className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
				>
					Submit Survey
				</button>
			</form>
		</div>
	),
};
