import type { Meta, StoryObj } from "@storybook/react";
import Skeleton from "./Skeleton";

const meta: Meta<typeof Skeleton> = {
	title: "Components/Skeleton",
	component: Skeleton,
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
	args: {
		className: "h-4 w-48",
	},
};

export const Shapes: Story = {
	render: () => (
		<div className="space-y-4">
			<div>
				<h4 className="text-sm font-medium mb-2">Rectangle</h4>
				<Skeleton className="h-4 w-48" />
			</div>

			<div>
				<h4 className="text-sm font-medium mb-2">Circle</h4>
				<Skeleton className="h-12 w-12 rounded-full" />
			</div>

			<div>
				<h4 className="text-sm font-medium mb-2">Square</h4>
				<Skeleton className="h-16 w-16" />
			</div>

			<div>
				<h4 className="text-sm font-medium mb-2">Rounded Rectangle</h4>
				<Skeleton className="h-8 w-32 rounded-lg" />
			</div>
		</div>
	),
};

export const Sizes: Story = {
	render: () => (
		<div className="space-y-4">
			<div>
				<h4 className="text-sm font-medium mb-2">Text Lines</h4>
				<div className="space-y-2">
					<Skeleton className="h-3 w-full" />
					<Skeleton className="h-3 w-4/5" />
					<Skeleton className="h-3 w-3/5" />
				</div>
			</div>

			<div>
				<h4 className="text-sm font-medium mb-2">Headings</h4>
				<div className="space-y-3">
					<Skeleton className="h-8 w-64" />
					<Skeleton className="h-6 w-48" />
					<Skeleton className="h-5 w-32" />
				</div>
			</div>

			<div>
				<h4 className="text-sm font-medium mb-2">Avatars</h4>
				<div className="flex gap-2">
					<Skeleton className="h-6 w-6 rounded-full" />
					<Skeleton className="h-8 w-8 rounded-full" />
					<Skeleton className="h-10 w-10 rounded-full" />
					<Skeleton className="h-12 w-12 rounded-full" />
				</div>
			</div>
		</div>
	),
};

export const CardSkeleton: Story = {
	render: () => (
		<div className="w-80 p-6 border rounded-xl space-y-4">
			<div className="flex items-center space-x-4">
				<Skeleton className="h-12 w-12 rounded-full" />
				<div className="space-y-2 flex-1">
					<Skeleton className="h-4 w-24" />
					<Skeleton className="h-3 w-32" />
				</div>
			</div>
			<div className="space-y-2">
				<Skeleton className="h-4 w-full" />
				<Skeleton className="h-4 w-full" />
				<Skeleton className="h-4 w-3/4" />
			</div>
			<div className="flex space-x-2">
				<Skeleton className="h-8 w-16" />
				<Skeleton className="h-8 w-20" />
			</div>
		</div>
	),
};

export const ArticleSkeleton: Story = {
	render: () => (
		<div className="max-w-2xl space-y-6">
			{/* Header */}
			<div className="space-y-3">
				<Skeleton className="h-8 w-3/4" />
				<div className="flex items-center space-x-3">
					<Skeleton className="h-8 w-8 rounded-full" />
					<div className="space-y-1">
						<Skeleton className="h-3 w-20" />
						<Skeleton className="h-3 w-16" />
					</div>
				</div>
			</div>

			{/* Featured Image */}
			<Skeleton className="h-48 w-full rounded-lg" />

			{/* Content */}
			<div className="space-y-3">
				<div className="space-y-2">
					<Skeleton className="h-4 w-full" />
					<Skeleton className="h-4 w-full" />
					<Skeleton className="h-4 w-5/6" />
				</div>

				<div className="space-y-2">
					<Skeleton className="h-4 w-full" />
					<Skeleton className="h-4 w-full" />
					<Skeleton className="h-4 w-4/5" />
					<Skeleton className="h-4 w-3/4" />
				</div>

				<div className="space-y-2">
					<Skeleton className="h-4 w-full" />
					<Skeleton className="h-4 w-full" />
					<Skeleton className="h-4 w-2/3" />
				</div>
			</div>
		</div>
	),
};

export const TableSkeleton: Story = {
	render: () => (
		<div className="w-full max-w-4xl space-y-4">
			{/* Table Header */}
			<div className="grid grid-cols-4 gap-4 pb-2 border-b">
				<Skeleton className="h-4 w-16" />
				<Skeleton className="h-4 w-20" />
				<Skeleton className="h-4 w-12" />
				<Skeleton className="h-4 w-18" />
			</div>

			{/* Table Rows */}
			{Array.from({ length: 5 }).map((_, i) => (
				<div key={i} className="grid grid-cols-4 gap-4 py-2">
					<div className="flex items-center space-x-2">
						<Skeleton className="h-6 w-6 rounded-full" />
						<Skeleton className="h-3 w-20" />
					</div>
					<Skeleton className="h-3 w-24" />
					<Skeleton className="h-6 w-12 rounded-full" />
					<div className="flex space-x-2">
						<Skeleton className="h-6 w-12" />
						<Skeleton className="h-6 w-12" />
					</div>
				</div>
			))}
		</div>
	),
};

export const DashboardSkeleton: Story = {
	render: () => (
		<div className="w-full max-w-6xl space-y-6">
			{/* Header */}
			<div className="flex justify-between items-center">
				<Skeleton className="h-8 w-48" />
				<Skeleton className="h-10 w-32" />
			</div>

			{/* Stats Cards */}
			<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
				{Array.from({ length: 4 }).map((_, i) => (
					<div key={i} className="p-4 border rounded-lg space-y-2">
						<Skeleton className="h-4 w-20" />
						<Skeleton className="h-8 w-16" />
						<Skeleton className="h-3 w-24" />
					</div>
				))}
			</div>

			{/* Chart and Recent Activity */}
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				<div className="lg:col-span-2 p-4 border rounded-lg">
					<Skeleton className="h-4 w-24 mb-4" />
					<Skeleton className="h-64 w-full" />
				</div>

				<div className="p-4 border rounded-lg space-y-4">
					<Skeleton className="h-4 w-32" />
					{Array.from({ length: 5 }).map((_, i) => (
						<div key={i} className="flex items-center space-x-3">
							<Skeleton className="h-8 w-8 rounded-full" />
							<div className="space-y-1 flex-1">
								<Skeleton className="h-3 w-full" />
								<Skeleton className="h-2 w-16" />
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	),
};
