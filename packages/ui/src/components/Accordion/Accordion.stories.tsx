import type { Meta, StoryObj } from "@storybook/react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@ui/components/Accordion";

interface AccordionProps {
	type?: "single" | "multiple";
	collapsible?: boolean;
	defaultValue?: string | string[];
	value?: string | string[];
	onValueChange?: (value: string | string[]) => void;
	className?: string;
	disabled?: boolean;
	orientation?: "horizontal" | "vertical";
}

const meta: Meta<AccordionProps> = {
	title: "Components/Accordion",
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
	argTypes: {
		type: {
			control: { type: "select" },
			options: ["single", "multiple"],
			description: "Whether single or multiple items can be opened at once",
		},
		collapsible: {
			control: "boolean",
			description: "When type is single, allows closing the open item",
		},
	},
};

export default meta;
type Story = StoryObj<AccordionProps>;

export const Default: Story = {
	args: {
		type: "single",
		collapsible: true,
	},
	render: (args) => (
		<Accordion {...(args as any)} className="w-full max-w-md">
			<AccordionItem value="item-1">
				<AccordionTrigger>Is it accessible?</AccordionTrigger>
				<AccordionContent>
					Yes. It adheres to the WAI-ARIA design pattern and uses semantic HTML elements to ensure
					accessibility.
				</AccordionContent>
			</AccordionItem>
			<AccordionItem value="item-2">
				<AccordionTrigger>Is it styled?</AccordionTrigger>
				<AccordionContent>
					Yes. It comes with default styles that matches the other components aesthetic.
				</AccordionContent>
			</AccordionItem>
			<AccordionItem value="item-3">
				<AccordionTrigger>Is it animated?</AccordionTrigger>
				<AccordionContent>
					Yes. It's animated by default, but you can disable it if you prefer.
				</AccordionContent>
			</AccordionItem>
		</Accordion>
	),
};

export const Multiple: Story = {
	args: {
		type: "multiple",
	},
	render: (args) => (
		<Accordion {...(args as any)} className="w-full max-w-md">
			<AccordionItem value="item-1">
				<AccordionTrigger>Can I open multiple items?</AccordionTrigger>
				<AccordionContent>
					Yes! With type="multiple", you can have multiple accordion items open at the same time.
				</AccordionContent>
			</AccordionItem>
			<AccordionItem value="item-2">
				<AccordionTrigger>How does it work?</AccordionTrigger>
				<AccordionContent>
					Each item can be independently opened and closed. This is useful for FAQ sections or when
					you want users to compare different options.
				</AccordionContent>
			</AccordionItem>
			<AccordionItem value="item-3">
				<AccordionTrigger>Any limitations?</AccordionTrigger>
				<AccordionContent>
					No major limitations. You can control the default open state and handle state changes as
					needed.
				</AccordionContent>
			</AccordionItem>
		</Accordion>
	),
};

export const FAQ: Story = {
	args: {
		type: "single",
		collapsible: true,
	},
	render: (args) => (
		<div className="w-full max-w-2xl">
			<h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
			<Accordion {...(args as any)}>
				<AccordionItem value="faq-1">
					<AccordionTrigger>What is your return policy?</AccordionTrigger>
					<AccordionContent>
						<div className="space-y-2">
							<p>
								We offer a 30-day return policy for most items. Items must be in original condition
								with tags attached.
							</p>
							<ul className="list-disc list-inside space-y-1 text-sm">
								<li>Returns are free for defective items</li>
								<li>Customer pays return shipping for size/preference changes</li>
								<li>Refunds are processed within 5-7 business days</li>
							</ul>
						</div>
					</AccordionContent>
				</AccordionItem>
				<AccordionItem value="faq-2">
					<AccordionTrigger>How long does shipping take?</AccordionTrigger>
					<AccordionContent>
						<div className="space-y-2">
							<p>Shipping times vary by location and method:</p>
							<ul className="list-disc list-inside space-y-1 text-sm">
								<li>Standard shipping: 3-5 business days</li>
								<li>Express shipping: 1-2 business days</li>
								<li>International shipping: 7-14 business days</li>
							</ul>
							<p className="text-sm text-muted-foreground">
								Orders placed before 2 PM EST ship the same day.
							</p>
						</div>
					</AccordionContent>
				</AccordionItem>
				<AccordionItem value="faq-3">
					<AccordionTrigger>Do you offer international shipping?</AccordionTrigger>
					<AccordionContent>
						Yes, we ship to over 50 countries worldwide. International shipping costs are calculated
						at checkout based on destination and package weight. Note that customers are responsible
						for any customs duties or taxes imposed by their country.
					</AccordionContent>
				</AccordionItem>
				<AccordionItem value="faq-4">
					<AccordionTrigger>How can I track my order?</AccordionTrigger>
					<AccordionContent>
						<div className="space-y-2">
							<p>You can track your order in several ways:</p>
							<ul className="list-disc list-inside space-y-1 text-sm">
								<li>Check your email for tracking information</li>
								<li>Log into your account and view order history</li>
								<li>Use the tracking number on the carrier's website</li>
							</ul>
							<p className="text-sm text-muted-foreground">
								Tracking information is usually available within 24 hours of shipment.
							</p>
						</div>
					</AccordionContent>
				</AccordionItem>
			</Accordion>
		</div>
	),
};

export const ProductFeatures: Story = {
	args: {
		type: "multiple",
		defaultValue: ["feature-1"],
	},
	render: (args) => (
		<div className="w-full max-w-xl">
			<h2 className="text-xl font-semibold mb-4">Product Features</h2>
			<Accordion {...(args as any)}>
				<AccordionItem value="feature-1">
					<AccordionTrigger>🚀 Performance</AccordionTrigger>
					<AccordionContent>
						<div className="space-y-3">
							<p>Built for speed and efficiency with modern web technologies.</p>
							<div className="grid grid-cols-2 gap-4 text-sm">
								<div className="space-y-1">
									<div className="font-medium">Loading Time</div>
									<div className="text-muted-foreground">&lt; 100ms</div>
								</div>
								<div className="space-y-1">
									<div className="font-medium">Bundle Size</div>
									<div className="text-muted-foreground">&lt; 50KB</div>
								</div>
							</div>
						</div>
					</AccordionContent>
				</AccordionItem>
				<AccordionItem value="feature-2">
					<AccordionTrigger>🎨 Customization</AccordionTrigger>
					<AccordionContent>
						<div className="space-y-2">
							<p>Highly customizable with CSS variables and theme support.</p>
							<ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
								<li>Dark and light theme support</li>
								<li>Custom color schemes</li>
								<li>Flexible layout options</li>
								<li>Custom animations and transitions</li>
							</ul>
						</div>
					</AccordionContent>
				</AccordionItem>
				<AccordionItem value="feature-3">
					<AccordionTrigger>♿ Accessibility</AccordionTrigger>
					<AccordionContent>
						<div className="space-y-2">
							<p>Fully accessible with WCAG 2.1 AA compliance and screen reader support.</p>
							<div className="flex flex-wrap gap-2 text-xs">
								<span className="bg-green-100 text-green-800 px-2 py-1 rounded">ARIA Labels</span>
								<span className="bg-green-100 text-green-800 px-2 py-1 rounded">
									Keyboard Navigation
								</span>
								<span className="bg-green-100 text-green-800 px-2 py-1 rounded">Screen Reader</span>
								<span className="bg-green-100 text-green-800 px-2 py-1 rounded">
									Focus Management
								</span>
							</div>
						</div>
					</AccordionContent>
				</AccordionItem>
				<AccordionItem value="feature-4">
					<AccordionTrigger>📱 Responsive</AccordionTrigger>
					<AccordionContent>
						Works seamlessly across all devices and screen sizes. Mobile-first design ensures
						optimal experience on phones, tablets, and desktops. Touch-friendly interactions and
						proper spacing for all form factors.
					</AccordionContent>
				</AccordionItem>
			</Accordion>
		</div>
	),
};

export const SingleCollapsible: Story = {
	args: {
		type: "single",
		collapsible: true,
		defaultValue: "item-1",
	},
	render: (args) => (
		<Accordion {...(args as any)} className="w-full max-w-md">
			<AccordionItem value="item-1">
				<AccordionTrigger>Collapsible Single Mode</AccordionTrigger>
				<AccordionContent>
					This accordion starts with this item open, and you can close it by clicking the trigger
					again since collapsible is set to true.
				</AccordionContent>
			</AccordionItem>
			<AccordionItem value="item-2">
				<AccordionTrigger>Another Item</AccordionTrigger>
				<AccordionContent>
					Opening this item will close the previous one, but you can also close this item to have no
					items open.
				</AccordionContent>
			</AccordionItem>
		</Accordion>
	),
};

export const SingleNonCollapsible: Story = {
	args: {
		type: "single",
		collapsible: false,
		defaultValue: "item-1",
	},
	render: (args) => (
		<Accordion {...(args as any)} className="w-full max-w-md">
			<AccordionItem value="item-1">
				<AccordionTrigger>Non-Collapsible Single Mode</AccordionTrigger>
				<AccordionContent>
					This accordion always keeps one item open. You cannot close this item without opening
					another one.
				</AccordionContent>
			</AccordionItem>
			<AccordionItem value="item-2">
				<AccordionTrigger>Switch to This Item</AccordionTrigger>
				<AccordionContent>
					Clicking this will close the previous item and open this one. There's always exactly one
					item open.
				</AccordionContent>
			</AccordionItem>
			<AccordionItem value="item-3">
				<AccordionTrigger>Or This One</AccordionTrigger>
				<AccordionContent>
					This behavior is useful for settings panels or when you always want some content visible.
				</AccordionContent>
			</AccordionItem>
		</Accordion>
	),
};

export const WithComplexContent: Story = {
	args: {
		type: "single",
		collapsible: true,
	},
	render: (args) => (
		<div className="w-full max-w-2xl">
			<Accordion {...(args as any)}>
				<AccordionItem value="complex-1">
					<AccordionTrigger>Rich Content Example</AccordionTrigger>
					<AccordionContent>
						<div className="space-y-4">
							<div className="flex items-center space-x-3">
								<div className="h-12 w-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg flex items-center justify-center text-white font-bold">
									A
								</div>
								<div>
									<h4 className="font-semibold">Advanced Features</h4>
									<p className="text-sm text-muted-foreground">Explore the advanced capabilities</p>
								</div>
							</div>
							<div className="grid grid-cols-2 gap-4">
								<div className="p-3 border rounded-lg">
									<h5 className="font-medium text-sm">Analytics</h5>
									<p className="text-xs text-muted-foreground mt-1">
										Track user engagement and behavior
									</p>
								</div>
								<div className="p-3 border rounded-lg">
									<h5 className="font-medium text-sm">Automation</h5>
									<p className="text-xs text-muted-foreground mt-1">Automate repetitive tasks</p>
								</div>
							</div>
							<button
								type="button"
								className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2 rounded-md text-sm font-medium transition-colors"
							>
								Get Started
							</button>
						</div>
					</AccordionContent>
				</AccordionItem>
				<AccordionItem value="complex-2">
					<AccordionTrigger>Data Visualization</AccordionTrigger>
					<AccordionContent>
						<div className="space-y-3">
							<p className="text-sm">Interactive charts and graphs to visualize your data</p>
							<div className="h-32 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg flex items-center justify-center border">
								<div className="text-center">
									<div className="text-2xl mb-2">📊</div>
									<div className="text-sm text-muted-foreground">Chart visualization area</div>
								</div>
							</div>
							<div className="flex justify-between text-sm">
								<span className="text-muted-foreground">Last 30 days</span>
								<span className="font-medium">↗ 23% increase</span>
							</div>
						</div>
					</AccordionContent>
				</AccordionItem>
			</Accordion>
		</div>
	),
};
