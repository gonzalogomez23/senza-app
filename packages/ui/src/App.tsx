import { useState } from "react";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@ui/components/Card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/components/Tabs";
import { Button } from "@ui/components/Button";
import { Input } from "@ui/components/Input";
import { Label } from "@ui/components/Label";
import { Textarea } from "@ui/components/Textarea";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@ui/components/Select";
import { Checkbox } from "@ui/components/Checkbox";
import { Badge } from "@ui/components/Badge";
import { Avatar, AvatarFallback, AvatarImage } from "@ui/components/Avatar";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@ui/components/Dialog";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@ui/components/DropdownMenu";
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from "@ui/components/NavigationMenu";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@ui/components/Accordion";
import { Separator } from "@ui/components/Separator";
import { Skeleton } from "@ui/components/Skeleton";

function App() {
	const [checkedItems, setCheckedItems] = useState({
		item1: false,
		item2: false,
		item3: false,
	});

	return (
		<div className="min-h-screen bg-background">
			<header className="border-b">
				<div className="container mx-auto px-4 py-3">
					<NavigationMenu>
						<NavigationMenuList>
							<NavigationMenuItem>
								<NavigationMenuTrigger>Components</NavigationMenuTrigger>
								<NavigationMenuContent>
									<div className="grid gap-3 p-4 w-[400px]">
										<NavigationMenuLink href="#forms">Forms</NavigationMenuLink>
										<NavigationMenuLink href="#data-display">Data Display</NavigationMenuLink>
										<NavigationMenuLink href="#feedback">Feedback</NavigationMenuLink>
									</div>
								</NavigationMenuContent>
							</NavigationMenuItem>
							<NavigationMenuItem>
								<NavigationMenuLink href="#examples">Examples</NavigationMenuLink>
							</NavigationMenuItem>
							<NavigationMenuItem>
								<NavigationMenuLink href="#documentation">Documentation</NavigationMenuLink>
							</NavigationMenuItem>
						</NavigationMenuList>
					</NavigationMenu>
					<div className="flex items-center justify-between mt-4">
						<div className="flex items-center space-x-4">
							<Avatar>
								<AvatarImage src="/placeholder-avatar.jpg" alt="User" />
								<AvatarFallback>UN</AvatarFallback>
							</Avatar>
							<div>
								<h1 className="text-2xl font-bold">Senza UI Component Library</h1>
								<p className="text-muted-foreground">Comprehensive React component showcase</p>
							</div>
						</div>
						<div className="flex items-center space-x-2">
							<Badge variant="secondary">v1.0.0</Badge>
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<Button variant="outline">Menu</Button>
								</DropdownMenuTrigger>
								<DropdownMenuContent>
									<DropdownMenuItem>Settings</DropdownMenuItem>
									<DropdownMenuItem>Profile</DropdownMenuItem>
									<DropdownMenuItem>Logout</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</div>
					</div>
				</div>
			</header>
			<main className="container mx-auto p-6">
				<Tabs defaultValue="overview" className="w-full">
					<TabsList className="grid w-full grid-cols-4 mb-6">
						<TabsTrigger value="overview">Overview</TabsTrigger>
						<TabsTrigger value="forms">Forms</TabsTrigger>
						<TabsTrigger value="data-display">Data Display</TabsTrigger>
						<TabsTrigger value="interactive">Interactive</TabsTrigger>
					</TabsList>
					<TabsContent value="overview" className="space-y-6">
						<Card>
							<CardHeader>
								<CardTitle>Welcome to Senza UI</CardTitle>
								<CardDescription>
									A comprehensive collection of reusable React components built with TypeScript and
									Tailwind CSS.
								</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
									<Card className="p-4">
										<div className="flex items-center space-x-2 mb-2">
											<Badge>Form Components</Badge>
										</div>
										<h3 className="font-semibold mb-2">Input Controls</h3>
										<p className="text-sm text-muted-foreground">
											Input, Textarea, Select, Checkbox and more
										</p>
									</Card>
									<Card className="p-4">
										<div className="flex items-center space-x-2 mb-2">
											<Badge variant="secondary">Data Display</Badge>
										</div>
										<h3 className="font-semibold mb-2">Content Display</h3>
										<p className="text-sm text-muted-foreground">
											Cards, Tables, Badges, Avatars and more
										</p>
									</Card>
									<Card className="p-4">
										<div className="flex items-center space-x-2 mb-2">
											<Badge variant="outline">Interactive</Badge>
										</div>
										<h3 className="font-semibold mb-2">User Interaction</h3>
										<p className="text-sm text-muted-foreground">
											Buttons, Dialogs, Dropdowns, Navigation
										</p>
									</Card>
								</div>
							</CardContent>
						</Card>
						<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
							<Card>
								<CardHeader className="pb-2">
									<CardTitle className="text-sm font-medium">Total Components</CardTitle>
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold">15+</div>
								</CardContent>
							</Card>
							<Card>
								<CardHeader className="pb-2">
									<CardTitle className="text-sm font-medium">TypeScript</CardTitle>
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold">100%</div>
								</CardContent>
							</Card>
							<Card>
								<CardHeader className="pb-2">
									<CardTitle className="text-sm font-medium">Accessibility</CardTitle>
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold">WCAG 2.1</div>
								</CardContent>
							</Card>
							<Card>
								<CardHeader className="pb-2">
									<CardTitle className="text-sm font-medium">Framework</CardTitle>
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold">React</div>
								</CardContent>
							</Card>
						</div>
					</TabsContent>
					<TabsContent value="forms" className="space-y-6">
						<Card>
							<CardHeader>
								<CardTitle>Form Components</CardTitle>
								<CardDescription>Interactive form controls and validation</CardDescription>
							</CardHeader>
							<CardContent className="space-y-6">
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									<div className="space-y-4">
										<div>
											<Label htmlFor="email">Email</Label>
											<Input id="email" type="email" placeholder="Enter your email" />
										</div>
										<div>
											<Label htmlFor="password">Password</Label>
											<Input id="password" type="password" placeholder="Enter your password" />
										</div>
										<div>
											<Label htmlFor="select">Select Option</Label>
											<Select>
												<SelectTrigger>
													<SelectValue placeholder="Choose an option" />
												</SelectTrigger>
												<SelectContent>
													<SelectItem value="option1">Option 1</SelectItem>
													<SelectItem value="option2">Option 2</SelectItem>
													<SelectItem value="option3">Option 3</SelectItem>
												</SelectContent>
											</Select>
										</div>
									</div>
									<div className="space-y-4">
										<div>
											<Label htmlFor="message">Message</Label>
											<Textarea id="message" placeholder="Enter your message" rows={4} />
										</div>
										<div className="space-y-2">
											<Label>Preferences</Label>
											<div className="flex items-center space-x-2">
												<Checkbox
													id="checkbox1"
													checked={checkedItems.item1}
													onCheckedChange={(checked) =>
														setCheckedItems((prev) => ({ ...prev, item1: checked as boolean }))
													}
												/>
												<Label htmlFor="checkbox1">Newsletter subscription</Label>
											</div>
											<div className="flex items-center space-x-2">
												<Checkbox
													id="checkbox2"
													checked={checkedItems.item2}
													onCheckedChange={(checked) =>
														setCheckedItems((prev) => ({ ...prev, item2: checked as boolean }))
													}
												/>
												<Label htmlFor="checkbox2">Marketing emails</Label>
											</div>
										</div>
									</div>
								</div>
								<Separator />
								<div className="flex justify-end space-x-2">
									<Button variant="outline">Cancel</Button>
									<Button>Submit</Button>
								</div>
							</CardContent>
						</Card>
					</TabsContent>
					<TabsContent value="data-display" className="space-y-6">
						<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
							<Card>
								<CardHeader>
									<CardTitle>User Profiles</CardTitle>
									<CardDescription>Avatar and badge examples</CardDescription>
								</CardHeader>
								<CardContent className="space-y-4">
									<div className="flex items-center space-x-3">
										<Avatar>
											<AvatarImage src="/avatar1.jpg" alt="User 1" />
											<AvatarFallback>U1</AvatarFallback>
										</Avatar>
										<div className="flex-1">
											<div className="flex items-center space-x-2">
												<span className="font-medium">John Doe</span>
												<Badge>Admin</Badge>
											</div>
											<p className="text-sm text-muted-foreground">john.doe@example.com</p>
										</div>
									</div>
									<div className="flex items-center space-x-3">
										<Avatar>
											<AvatarImage src="/avatar2.jpg" alt="User 2" />
											<AvatarFallback>U2</AvatarFallback>
										</Avatar>
										<div className="flex-1">
											<div className="flex items-center space-x-2">
												<span className="font-medium">Jane Smith</span>
												<Badge variant="secondary">User</Badge>
											</div>
											<p className="text-sm text-muted-foreground">jane.smith@example.com</p>
										</div>
									</div>
								</CardContent>
							</Card>
							<Card>
								<CardHeader>
									<CardTitle>Loading States</CardTitle>
									<CardDescription>Skeleton components for loading</CardDescription>
								</CardHeader>
								<CardContent className="space-y-4">
									<div className="flex items-center space-x-4">
										<Skeleton className="h-12 w-12 rounded-full" />
										<div className="space-y-2">
											<Skeleton className="h-4 w-[250px]" />
											<Skeleton className="h-4 w-[200px]" />
										</div>
									</div>
									<Skeleton className="h-4 w-full" />
									<Skeleton className="h-4 w-full" />
									<Skeleton className="h-4 w-3/4" />
								</CardContent>
							</Card>
						</div>
						<Card>
							<CardHeader>
								<CardTitle>FAQ Section</CardTitle>
								<CardDescription>Expandable accordion content</CardDescription>
							</CardHeader>
							<CardContent>
								<Accordion type="single" collapsible>
									<AccordionItem value="item-1">
										<AccordionTrigger>How do I get started?</AccordionTrigger>
										<AccordionContent>
											Simply install the package and import the components you need. Each component
											comes with TypeScript support and comprehensive documentation.
										</AccordionContent>
									</AccordionItem>
									<AccordionItem value="item-2">
										<AccordionTrigger>Is it accessible?</AccordionTrigger>
										<AccordionContent>
											Yes, all components follow WCAG 2.1 guidelines and include proper ARIA
											attributes for screen readers and keyboard navigation.
										</AccordionContent>
									</AccordionItem>
									<AccordionItem value="item-3">
										<AccordionTrigger>Can I customize the styling?</AccordionTrigger>
										<AccordionContent>
											Absolutely! The components use Tailwind CSS classes and CSS variables that can
											be customized to match your brand.
										</AccordionContent>
									</AccordionItem>
								</Accordion>
							</CardContent>
						</Card>
					</TabsContent>
					<TabsContent value="interactive" className="space-y-6">
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<Card>
								<CardHeader>
									<CardTitle>Buttons & Actions</CardTitle>
									<CardDescription>Various button styles and interactions</CardDescription>
								</CardHeader>
								<CardContent className="space-y-4">
									<div className="flex flex-wrap gap-2">
										<Button>Primary</Button>
										<Button variant="secondary">Secondary</Button>
										<Button variant="outline">Outline</Button>
										<Button variant="ghost">Ghost</Button>
										<Button variant="destructive">Destructive</Button>
									</div>
									<div className="flex flex-wrap gap-2">
										<Button size="sm">Small</Button>
										<Button size="default">Default</Button>
										<Button size="lg">Large</Button>
									</div>
								</CardContent>
							</Card>
							<Card>
								<CardHeader>
									<CardTitle>Dialog Example</CardTitle>
									<CardDescription>Modal dialogs and overlays</CardDescription>
								</CardHeader>
								<CardContent>
									<Dialog>
										<DialogTrigger asChild>
											<Button>Open Dialog</Button>
										</DialogTrigger>
										<DialogContent>
											<DialogHeader>
												<DialogTitle>Dialog Title</DialogTitle>
												<DialogDescription>
													This is a sample dialog content. You can add forms, content, or any other
													components here.
												</DialogDescription>
											</DialogHeader>
											<div className="py-4">
												<p>Dialog content goes here...</p>
											</div>
										</DialogContent>
									</Dialog>
								</CardContent>
							</Card>
						</div>
					</TabsContent>
				</Tabs>
			</main>
			<footer className="border-t mt-12">
				<div className="container mx-auto px-4 py-6">
					<div className="flex justify-between items-center">
						<p className="text-sm text-muted-foreground">
							© 2024 Senza UI Component Library. Built with React & TypeScript.
						</p>
						<div className="flex space-x-4">
							<Badge variant="outline">React</Badge>
							<Badge variant="outline">TypeScript</Badge>
							<Badge variant="outline">Tailwind CSS</Badge>
						</div>
					</div>
				</div>
			</footer>
		</div>
	);
}

export default App;
