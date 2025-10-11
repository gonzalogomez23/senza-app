import type { Meta, StoryObj } from "@storybook/react";
import Label from "../Label/Label";
import Textarea from "./Textarea";

const meta: Meta<typeof Textarea> = {
	title: "Components/Textarea",
	component: Textarea,
	parameters: {
		layout: "centered",
	},
	tags: ["autodocs"],
	argTypes: {
		placeholder: {
			control: { type: "text" },
		},
		disabled: {
			control: { type: "boolean" },
		},
		rows: {
			control: { type: "number" },
		},
		className: {
			control: { type: "text" },
		},
	},
	args: {
		placeholder: "Enter your message...",
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		placeholder: "Type your message here...",
	},
};

export const WithLabel: Story = {
	render: () => (
		<div className="w-80 space-y-2">
			<Label htmlFor="message">Message</Label>
			<Textarea id="message" placeholder="Enter your message..." />
		</div>
	),
};

export const Sizes: Story = {
	render: () => (
		<div className="w-80 space-y-4">
			<div className="space-y-2">
				<Label htmlFor="small">Small (3 rows)</Label>
				<Textarea id="small" rows={3} placeholder="Small textarea..." />
			</div>

			<div className="space-y-2">
				<Label htmlFor="medium">Medium (5 rows)</Label>
				<Textarea id="medium" rows={5} placeholder="Medium textarea..." />
			</div>

			<div className="space-y-2">
				<Label htmlFor="large">Large (8 rows)</Label>
				<Textarea id="large" rows={8} placeholder="Large textarea..." />
			</div>
		</div>
	),
};

export const States: Story = {
	render: () => (
		<div className="w-80 space-y-4">
			<div className="space-y-2">
				<Label htmlFor="normal">Normal State</Label>
				<Textarea id="normal" placeholder="Normal textarea" />
			</div>

			<div className="space-y-2">
				<Label htmlFor="disabled">Disabled State</Label>
				<Textarea id="disabled" disabled placeholder="Disabled textarea" />
			</div>

			<div className="space-y-2">
				<Label htmlFor="readonly">Read-only State</Label>
				<Textarea
					id="readonly"
					readOnly
					defaultValue="This is read-only content that cannot be edited."
				/>
			</div>

			<div className="space-y-2">
				<Label htmlFor="required">Required Field</Label>
				<Textarea id="required" required placeholder="Required textarea" />
			</div>
		</div>
	),
};

export const WithError: Story = {
	render: () => (
		<div className="w-80 space-y-2">
			<Label htmlFor="error-textarea">Description</Label>
			<Textarea
				id="error-textarea"
				placeholder="Enter description"
				aria-invalid="true"
				defaultValue="This text is too short"
			/>
			<p className="text-sm text-destructive">Description must be at least 50 characters long.</p>
		</div>
	),
};

export const WithCharacterCount: Story = {
	render: () => {
		const maxLength = 280;
		return (
			<div className="w-80 space-y-2">
				<Label htmlFor="tweet">Tweet</Label>
				<Textarea
					id="tweet"
					maxLength={maxLength}
					placeholder="What's happening?"
					defaultValue="This is a sample tweet with character counting functionality."
				/>
				<div className="flex justify-between text-sm text-muted-foreground">
					<span>Characters remaining</span>
					<span>215/{maxLength}</span>
				</div>
			</div>
		);
	},
};

export const AutoResize: Story = {
	render: () => (
		<div className="w-80 space-y-4">
			<div className="space-y-2">
				<Label htmlFor="auto-resize">Auto-resizing Textarea</Label>
				<Textarea
					id="auto-resize"
					placeholder="Start typing and this textarea will grow automatically..."
					defaultValue="This textarea uses field-sizing-content to automatically adjust its height based on the content. Try adding more lines to see it in action!"
				/>
				<p className="text-sm text-muted-foreground">
					This textarea automatically adjusts its height as you type.
				</p>
			</div>
		</div>
	),
};

export const FormExample: Story = {
	render: () => (
		<form className="w-80 space-y-6">
			<div className="space-y-2">
				<Label htmlFor="subject">
					Subject
					<span className="text-red-500 ml-1">*</span>
				</Label>
				<input
					id="subject"
					type="text"
					required
					placeholder="Enter subject"
					className="w-full px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
				/>
			</div>

			<div className="space-y-2">
				<Label htmlFor="message-form">
					Message
					<span className="text-red-500 ml-1">*</span>
				</Label>
				<Textarea
					id="message-form"
					required
					rows={6}
					placeholder="Enter your detailed message here..."
				/>
			</div>

			<div className="space-y-2">
				<Label htmlFor="notes">Additional Notes</Label>
				<Textarea id="notes" rows={3} placeholder="Any additional information (optional)" />
			</div>

			<div className="flex gap-2">
				<button
					type="submit"
					className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
				>
					Send Message
				</button>
				<button
					type="button"
					className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
				>
					Save Draft
				</button>
			</div>
		</form>
	),
};

export const CodeEditor: Story = {
	render: () => (
		<div className="w-96 space-y-2">
			<Label htmlFor="code">Code Snippet</Label>
			<Textarea
				id="code"
				rows={12}
				className="font-mono text-sm"
				defaultValue={`function greetUser(name) {
  if (!name) {
    throw new Error('Name is required');
  }
  
  return \`Hello, \${name}! Welcome to our application.\`;
}

// Example usage
const greeting = greetUser('Alice');
console.log(greeting);`}
			/>
			<p className="text-sm text-muted-foreground">
				This textarea uses a monospace font, perfect for code snippets.
			</p>
		</div>
	),
};

export const ReviewForm: Story = {
	render: () => (
		<div className="w-96 space-y-6">
			<h3 className="text-lg font-semibold">Write a Review</h3>

			<div className="flex items-center gap-2">
				<Label>Rating:</Label>
				<div className="flex gap-1">
					{[1, 2, 3, 4, 5].map((star) => (
						<button key={star} type="button" className="text-yellow-400 hover:text-yellow-500">
							<svg
								className="w-5 h-5 fill-current"
								viewBox="0 0 20 20"
								aria-label={`${star} star rating`}
							>
								<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
							</svg>
						</button>
					))}
				</div>
			</div>

			<div className="space-y-2">
				<Label htmlFor="review-title">Review Title</Label>
				<input
					id="review-title"
					type="text"
					placeholder="Summarize your experience"
					className="w-full px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
				/>
			</div>

			<div className="space-y-2">
				<Label htmlFor="review-text">Your Review</Label>
				<Textarea
					id="review-text"
					rows={6}
					placeholder="Share your thoughts about this product. What did you like or dislike? How did it meet your expectations?"
				/>
			</div>

			<div className="flex items-center gap-2">
				<input type="checkbox" id="recommend" className="h-4 w-4" />
				<Label htmlFor="recommend">I would recommend this product</Label>
			</div>

			<button
				type="submit"
				className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
			>
				Submit Review
			</button>
		</div>
	),
};
