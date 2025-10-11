import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@ui/components/Card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/components/Tabs";

function App() {
	return (
		<div className="container mx-auto p-8">
			<h1 className="text-3xl font-bold mb-8">Senza UI Components</h1>

			<Tabs defaultValue="overview" className="w-full">
				<TabsList className="grid w-full grid-cols-3">
					<TabsTrigger value="overview">Overview</TabsTrigger>
					<TabsTrigger value="components">Components</TabsTrigger>
					<TabsTrigger value="examples">Examples</TabsTrigger>
				</TabsList>

				<TabsContent value="overview" className="mt-6">
					<Card>
						<CardHeader>
							<CardTitle>Welcome to Senza UI</CardTitle>
						</CardHeader>
						<CardContent>
							<p>This is your component library showcase app.</p>
						</CardContent>
					</Card>
				</TabsContent>

				<TabsContent value="components" className="mt-6">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
						{/* Add your component showcases here */}
					</div>
				</TabsContent>
			</Tabs>
		</div>
	);
}

export default App;
