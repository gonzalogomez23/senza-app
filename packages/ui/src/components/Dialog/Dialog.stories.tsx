import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@ui/components/Button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogOverlay,
	DialogPortal,
	DialogTitle,
	DialogTrigger,
} from "@ui/components/Dialog";
import { Input } from "@ui/components/Input";
import { Label } from "@ui/components/Label";
import { Textarea } from "@ui/components/Textarea";
import { useState } from "react";

const meta: Meta<typeof Dialog> = {
	title: "Components/Dialog",
	component: Dialog,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="outline">Open Dialog</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Dialog Title</DialogTitle>
					<DialogDescription>
						This is a simple dialog with a title and description. You can add any content here.
					</DialogDescription>
				</DialogHeader>
				<div className="py-4">
					<p className="text-sm text-muted-foreground">
						This is the main content area of the dialog. You can place forms, text, images, or any
						other content here.
					</p>
				</div>
				<DialogFooter>
					<DialogClose asChild>
						<Button variant="outline">Cancel</Button>
					</DialogClose>
					<Button>Continue</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	),
};

export const WithForm: Story = {
	render: function WithForm() {
		const [name, setName] = useState("");
		const [email, setEmail] = useState("");
		const [message, setMessage] = useState("");

		const handleSubmit = (e: React.FormEvent) => {
			e.preventDefault();
			// Handle form submission
			console.log({ name, email, message });
		};

		return (
			<Dialog>
				<DialogTrigger asChild>
					<Button>Contact Us</Button>
				</DialogTrigger>
				<DialogContent className="sm:max-w-[425px]">
					<DialogHeader>
						<DialogTitle>Contact Form</DialogTitle>
						<DialogDescription>
							Send us a message and we'll get back to you as soon as possible.
						</DialogDescription>
					</DialogHeader>
					<form onSubmit={handleSubmit}>
						<div className="grid gap-4 py-4">
							<div className="grid grid-cols-4 items-center gap-4">
								<Label htmlFor="name" className="text-right">
									Name
								</Label>
								<Input
									id="name"
									value={name}
									onChange={(e) => setName(e.target.value)}
									className="col-span-3"
									placeholder="Your name"
								/>
							</div>
							<div className="grid grid-cols-4 items-center gap-4">
								<Label htmlFor="email" className="text-right">
									Email
								</Label>
								<Input
									id="email"
									type="email"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									className="col-span-3"
									placeholder="your@email.com"
								/>
							</div>
							<div className="grid grid-cols-4 items-center gap-4">
								<Label htmlFor="message" className="text-right">
									Message
								</Label>
								<Textarea
									id="message"
									value={message}
									onChange={(e) => setMessage(e.target.value)}
									className="col-span-3"
									placeholder="Your message here..."
									rows={3}
								/>
							</div>
						</div>
						<DialogFooter>
							<DialogClose asChild>
								<Button variant="outline">Cancel</Button>
							</DialogClose>
							<Button type="submit">Send Message</Button>
						</DialogFooter>
					</form>
				</DialogContent>
			</Dialog>
		);
	},
};

export const Confirmation: Story = {
	render: () => (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="destructive">Delete Account</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Are you absolutely sure?</DialogTitle>
					<DialogDescription>
						This action cannot be undone. This will permanently delete your account and remove your
						data from our servers.
					</DialogDescription>
				</DialogHeader>
				<DialogFooter>
					<DialogClose asChild>
						<Button variant="outline">Cancel</Button>
					</DialogClose>
					<Button variant="destructive">Delete Account</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	),
};

export const Alert: Story = {
	render: () => (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="outline">Show Alert</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>⚠️ Warning</DialogTitle>
					<DialogDescription>
						Your session will expire in 5 minutes due to inactivity. Please save your work to avoid
						losing any changes.
					</DialogDescription>
				</DialogHeader>
				<div className="py-4">
					<div className="flex items-center space-x-2 text-sm">
						<div className="h-2 w-2 bg-yellow-500 rounded-full animate-pulse"></div>
						<span className="text-muted-foreground">Auto-save is enabled for this document</span>
					</div>
				</div>
				<DialogFooter>
					<DialogClose asChild>
						<Button variant="outline">Extend Session</Button>
					</DialogClose>
					<Button>Save Now</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	),
};

export const LargeContent: Story = {
	render: () => (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="outline">View Terms</Button>
			</DialogTrigger>
			<DialogContent className="max-w-4xl max-h-[80vh] overflow-auto">
				<DialogHeader>
					<DialogTitle>Terms of Service</DialogTitle>
					<DialogDescription>
						Please read and accept our terms of service before continuing.
					</DialogDescription>
				</DialogHeader>
				<div className="py-4 space-y-4">
					<section>
						<h3 className="text-lg font-semibold mb-2">1. Acceptance of Terms</h3>
						<p className="text-sm text-muted-foreground">
							By accessing and using this service, you accept and agree to be bound by the terms and
							provision of this agreement. If you do not agree to abide by the above, please do not
							use this service.
						</p>
					</section>
					<section>
						<h3 className="text-lg font-semibold mb-2">2. Use License</h3>
						<p className="text-sm text-muted-foreground">
							Permission is granted to temporarily download one copy of the materials on our website
							for personal, non-commercial transitory viewing only. This is the grant of a license,
							not a transfer of title, and under this license you may not:
						</p>
						<ul className="list-disc list-inside mt-2 space-y-1 text-sm text-muted-foreground">
							<li>modify or copy the materials</li>
							<li>use the materials for any commercial purpose</li>
							<li>attempt to decompile or reverse engineer any software</li>
							<li>remove any copyright or other proprietary notations</li>
						</ul>
					</section>
					<section>
						<h3 className="text-lg font-semibold mb-2">3. Disclaimer</h3>
						<p className="text-sm text-muted-foreground">
							The materials on our website are provided on an 'as is' basis. To the fullest extent
							permitted by law, this Company excludes all representations, warranties, conditions
							and terms whether express or implied.
						</p>
					</section>
					<section>
						<h3 className="text-lg font-semibold mb-2">4. Limitations</h3>
						<p className="text-sm text-muted-foreground">
							In no event shall our company or its suppliers be liable for any damages (including,
							without limitation, damages for loss of data or profit, or due to business
							interruption) arising out of the use or inability to use the materials on our website.
						</p>
					</section>
				</div>
				<DialogFooter>
					<DialogClose asChild>
						<Button variant="outline">Decline</Button>
					</DialogClose>
					<Button>Accept Terms</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	),
};

export const WithoutHeader: Story = {
	render: () => (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="outline">Quick Action</Button>
			</DialogTrigger>
			<DialogContent className="sm:max-w-md">
				<div className="flex flex-col items-center justify-center py-8 text-center">
					<div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
						<svg
							className="h-6 w-6 text-green-600"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M5 13l4 4L19 7"
							/>
						</svg>
					</div>
					<h3 className="text-lg font-semibold mb-2">Success!</h3>
					<p className="text-sm text-muted-foreground mb-6">
						Your changes have been saved successfully.
					</p>
					<DialogClose asChild>
						<Button className="w-full">Continue</Button>
					</DialogClose>
				</div>
			</DialogContent>
		</Dialog>
	),
};

export const CustomOverlay: Story = {
	render: () => (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="outline">Custom Overlay</Button>
			</DialogTrigger>
			<DialogPortal>
				<DialogOverlay className="bg-black/80 backdrop-blur-sm" />
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Custom Overlay Effect</DialogTitle>
						<DialogDescription>
							This dialog has a custom overlay with blur effect and higher opacity.
						</DialogDescription>
					</DialogHeader>
					<div className="py-4">
						<p className="text-sm text-muted-foreground">
							Notice the blurred background behind this dialog. This creates a more dramatic focus
							effect.
						</p>
					</div>
					<DialogFooter>
						<DialogClose asChild>
							<Button>Close</Button>
						</DialogClose>
					</DialogFooter>
				</DialogContent>
			</DialogPortal>
		</Dialog>
	),
};

export const NestedForm: Story = {
	render: function NestedForm() {
		const [step, setStep] = useState(1);
		const [formData, setFormData] = useState({
			firstName: "",
			lastName: "",
			email: "",
			company: "",
			role: "",
			message: "",
		});

		const updateFormData = (field: string, value: string) => {
			setFormData((prev) => ({ ...prev, [field]: value }));
		};

		const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
		const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

		return (
			<Dialog>
				<DialogTrigger asChild>
					<Button>Multi-step Form</Button>
				</DialogTrigger>
				<DialogContent className="sm:max-w-[500px]">
					<DialogHeader>
						<DialogTitle>Registration Form</DialogTitle>
						<DialogDescription>Step {step} of 3 - Complete all steps to register</DialogDescription>
					</DialogHeader>
					<div className="py-4">
						{step === 1 && (
							<div className="space-y-4">
								<h3 className="font-medium">Personal Information</h3>
								<div className="grid grid-cols-2 gap-4">
									<div>
										<Label htmlFor="firstName">First Name</Label>
										<Input
											id="firstName"
											value={formData.firstName}
											onChange={(e) => updateFormData("firstName", e.target.value)}
											placeholder="John"
										/>
									</div>
									<div>
										<Label htmlFor="lastName">Last Name</Label>
										<Input
											id="lastName"
											value={formData.lastName}
											onChange={(e) => updateFormData("lastName", e.target.value)}
											placeholder="Doe"
										/>
									</div>
								</div>
								<div>
									<Label htmlFor="email">Email</Label>
									<Input
										id="email"
										type="email"
										value={formData.email}
										onChange={(e) => updateFormData("email", e.target.value)}
										placeholder="john.doe@example.com"
									/>
								</div>
							</div>
						)}
						{step === 2 && (
							<div className="space-y-4">
								<h3 className="font-medium">Professional Information</h3>
								<div>
									<Label htmlFor="company">Company</Label>
									<Input
										id="company"
										value={formData.company}
										onChange={(e) => updateFormData("company", e.target.value)}
										placeholder="Acme Corp"
									/>
								</div>
								<div>
									<Label htmlFor="role">Role</Label>
									<Input
										id="role"
										value={formData.role}
										onChange={(e) => updateFormData("role", e.target.value)}
										placeholder="Software Engineer"
									/>
								</div>
							</div>
						)}
						{step === 3 && (
							<div className="space-y-4">
								<h3 className="font-medium">Additional Information</h3>
								<div>
									<Label htmlFor="message">Message (Optional)</Label>
									<Textarea
										id="message"
										value={formData.message}
										onChange={(e) => updateFormData("message", e.target.value)}
										placeholder="Tell us more about yourself..."
										rows={4}
									/>
								</div>
							</div>
						)}
					</div>
					<DialogFooter className="flex justify-between">
						<div>
							{step > 1 && (
								<Button variant="outline" onClick={prevStep}>
									Previous
								</Button>
							)}
						</div>
						<div className="space-x-2">
							<DialogClose asChild>
								<Button variant="outline">Cancel</Button>
							</DialogClose>
							{step < 3 ? (
								<Button onClick={nextStep}>Next</Button>
							) : (
								<Button>Complete Registration</Button>
							)}
						</div>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		);
	},
};
