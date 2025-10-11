import type { Meta, StoryObj } from "@storybook/react";
import { Avatar, AvatarFallback, AvatarImage } from "./index";

const meta: Meta<typeof Avatar> = {
	title: "Components/Avatar",
	component: Avatar,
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
		<Avatar>
			<AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
			<AvatarFallback>CN</AvatarFallback>
		</Avatar>
	),
};

export const WithFallback: Story = {
	render: () => (
		<Avatar>
			<AvatarImage src="https://broken-link.png" alt="Broken" />
			<AvatarFallback>JD</AvatarFallback>
		</Avatar>
	),
};

export const FallbackOnly: Story = {
	render: () => (
		<Avatar>
			<AvatarFallback>AB</AvatarFallback>
		</Avatar>
	),
};

export const Sizes: Story = {
	render: () => (
		<div className="flex items-center gap-4">
			<Avatar className="size-6">
				<AvatarImage src="https://github.com/shadcn.png" alt="Small" />
				<AvatarFallback className="text-xs">S</AvatarFallback>
			</Avatar>

			<Avatar className="size-8">
				<AvatarImage src="https://github.com/shadcn.png" alt="Default" />
				<AvatarFallback className="text-sm">M</AvatarFallback>
			</Avatar>

			<Avatar className="size-10">
				<AvatarImage src="https://github.com/shadcn.png" alt="Large" />
				<AvatarFallback>L</AvatarFallback>
			</Avatar>

			<Avatar className="size-12">
				<AvatarImage src="https://github.com/shadcn.png" alt="Extra Large" />
				<AvatarFallback className="text-lg">XL</AvatarFallback>
			</Avatar>

			<Avatar className="size-16">
				<AvatarImage src="https://github.com/shadcn.png" alt="Extra Extra Large" />
				<AvatarFallback className="text-xl">2X</AvatarFallback>
			</Avatar>
		</div>
	),
};

export const UserProfiles: Story = {
	render: () => (
		<div className="space-y-4">
			<div className="flex items-center gap-3">
				<Avatar>
					<AvatarImage src="https://github.com/shadcn.png" alt="John Doe" />
					<AvatarFallback>JD</AvatarFallback>
				</Avatar>
				<div>
					<p className="font-medium">John Doe</p>
					<p className="text-sm text-gray-500">john@example.com</p>
				</div>
			</div>

			<div className="flex items-center gap-3">
				<Avatar>
					<AvatarImage src="https://broken-link.png" alt="Jane Smith" />
					<AvatarFallback>JS</AvatarFallback>
				</Avatar>
				<div>
					<p className="font-medium">Jane Smith</p>
					<p className="text-sm text-gray-500">jane@example.com</p>
				</div>
			</div>

			<div className="flex items-center gap-3">
				<Avatar>
					<AvatarFallback>AB</AvatarFallback>
				</Avatar>
				<div>
					<p className="font-medium">Alex Brown</p>
					<p className="text-sm text-gray-500">alex@example.com</p>
				</div>
			</div>
		</div>
	),
};

export const AvatarGroup: Story = {
	render: () => (
		<div className="space-y-6">
			<div>
				<h4 className="text-sm font-medium mb-3">Team Members (Overlapping)</h4>
				<div className="flex -space-x-2">
					<Avatar className="border-2 border-white">
						<AvatarImage src="https://github.com/shadcn.png" alt="User 1" />
						<AvatarFallback>U1</AvatarFallback>
					</Avatar>
					<Avatar className="border-2 border-white">
						<AvatarImage src="https://broken-link1.png" alt="User 2" />
						<AvatarFallback>U2</AvatarFallback>
					</Avatar>
					<Avatar className="border-2 border-white">
						<AvatarImage src="https://broken-link2.png" alt="User 3" />
						<AvatarFallback>U3</AvatarFallback>
					</Avatar>
					<Avatar className="border-2 border-white">
						<AvatarFallback>U4</AvatarFallback>
					</Avatar>
					<Avatar className="border-2 border-white bg-gray-100">
						<AvatarFallback className="text-xs">+2</AvatarFallback>
					</Avatar>
				</div>
			</div>

			<div>
				<h4 className="text-sm font-medium mb-3">Project Contributors</h4>
				<div className="flex gap-2">
					<Avatar>
						<AvatarImage src="https://github.com/shadcn.png" alt="Contributor 1" />
						<AvatarFallback>C1</AvatarFallback>
					</Avatar>
					<Avatar>
						<AvatarFallback>C2</AvatarFallback>
					</Avatar>
					<Avatar>
						<AvatarFallback>C3</AvatarFallback>
					</Avatar>
					<Avatar>
						<AvatarFallback>C4</AvatarFallback>
					</Avatar>
				</div>
			</div>
		</div>
	),
};

export const WithStatus: Story = {
	render: () => (
		<div className="space-y-4">
			<div className="flex items-center gap-3">
				<div className="relative">
					<Avatar>
						<AvatarImage src="https://github.com/shadcn.png" alt="Online user" />
						<AvatarFallback>ON</AvatarFallback>
					</Avatar>
					<div className="absolute -bottom-0.5 -right-0.5 size-3 bg-green-500 rounded-full border-2 border-white"></div>
				</div>
				<div>
					<p className="font-medium">Online User</p>
					<p className="text-sm text-green-600">Active now</p>
				</div>
			</div>

			<div className="flex items-center gap-3">
				<div className="relative">
					<Avatar>
						<AvatarFallback>AW</AvatarFallback>
					</Avatar>
					<div className="absolute -bottom-0.5 -right-0.5 size-3 bg-yellow-500 rounded-full border-2 border-white"></div>
				</div>
				<div>
					<p className="font-medium">Away User</p>
					<p className="text-sm text-yellow-600">Away</p>
				</div>
			</div>

			<div className="flex items-center gap-3">
				<div className="relative">
					<Avatar>
						<AvatarFallback>OF</AvatarFallback>
					</Avatar>
					<div className="absolute -bottom-0.5 -right-0.5 size-3 bg-gray-400 rounded-full border-2 border-white"></div>
				</div>
				<div>
					<p className="font-medium">Offline User</p>
					<p className="text-sm text-gray-500">Last seen 2 hours ago</p>
				</div>
			</div>
		</div>
	),
};

export const ChatList: Story = {
	render: () => (
		<div className="w-80 space-y-1">
			{[
				{
					name: "Alice Johnson",
					message: "Hey there! How are you?",
					time: "2m",
					online: true,
					image: "https://github.com/shadcn.png",
				},
				{
					name: "Bob Smith",
					message: "Can you review this please?",
					time: "5m",
					online: false,
					image: null,
				},
				{
					name: "Carol Davis",
					message: "Thanks for the help!",
					time: "1h",
					online: true,
					image: null,
				},
				{
					name: "David Wilson",
					message: "Meeting at 3 PM",
					time: "2h",
					online: false,
					image: null,
				},
				{
					name: "Eva Brown",
					message: "Perfect! Let's do it.",
					time: "1d",
					online: true,
					image: "https://github.com/shadcn.png",
				},
			].map((chat, i) => (
				<div
					key={i}
					className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
				>
					<div className="relative">
						<Avatar>
							{chat.image && <AvatarImage src={chat.image} alt={chat.name} />}
							<AvatarFallback>
								{chat.name
									.split(" ")
									.map((n) => n[0])
									.join("")}
							</AvatarFallback>
						</Avatar>
						{chat.online && (
							<div className="absolute -bottom-0.5 -right-0.5 size-3 bg-green-500 rounded-full border-2 border-white"></div>
						)}
					</div>
					<div className="flex-1 min-w-0">
						<div className="flex items-center justify-between">
							<p className="font-medium truncate">{chat.name}</p>
							<span className="text-xs text-gray-500">{chat.time}</span>
						</div>
						<p className="text-sm text-gray-600 truncate">{chat.message}</p>
					</div>
				</div>
			))}
		</div>
	),
};

export const CustomColors: Story = {
	render: () => (
		<div className="flex gap-4">
			<Avatar className="bg-blue-500">
				<AvatarFallback className="text-white">BL</AvatarFallback>
			</Avatar>

			<Avatar className="bg-green-500">
				<AvatarFallback className="text-white">GR</AvatarFallback>
			</Avatar>

			<Avatar className="bg-purple-500">
				<AvatarFallback className="text-white">PU</AvatarFallback>
			</Avatar>

			<Avatar className="bg-orange-500">
				<AvatarFallback className="text-white">OR</AvatarFallback>
			</Avatar>

			<Avatar className="bg-pink-500">
				<AvatarFallback className="text-white">PK</AvatarFallback>
			</Avatar>

			<Avatar className="bg-gradient-to-r from-blue-400 to-purple-500">
				<AvatarFallback className="text-white">GD</AvatarFallback>
			</Avatar>
		</div>
	),
};

export const ProfileCard: Story = {
	render: () => (
		<div className="w-80 p-6 border rounded-lg">
			<div className="flex items-center gap-4">
				<Avatar className="size-16">
					<AvatarImage src="https://github.com/shadcn.png" alt="Profile" />
					<AvatarFallback className="text-2xl">JD</AvatarFallback>
				</Avatar>
				<div className="flex-1">
					<h3 className="text-xl font-semibold">John Doe</h3>
					<p className="text-gray-600">Senior Developer</p>
					<p className="text-sm text-gray-500">john.doe@company.com</p>
				</div>
			</div>

			<div className="mt-4 pt-4 border-t">
				<div className="grid grid-cols-3 gap-4 text-center">
					<div>
						<div className="text-lg font-semibold">127</div>
						<div className="text-xs text-gray-500">Projects</div>
					</div>
					<div>
						<div className="text-lg font-semibold">2.4k</div>
						<div className="text-xs text-gray-500">Commits</div>
					</div>
					<div>
						<div className="text-lg font-semibold">45</div>
						<div className="text-xs text-gray-500">Reviews</div>
					</div>
				</div>
			</div>

			<div className="mt-4 pt-4 border-t">
				<button
					type="button"
					className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
				>
					View Profile
				</button>
			</div>
		</div>
	),
};
