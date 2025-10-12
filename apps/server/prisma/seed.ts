import { PrismaClient, $Enums } from "./generated/prisma";
const prisma = new PrismaClient();

async function main() {
	const italianCuisine = await prisma.cuisine.upsert({
		where: { slug: "italian" },
		update: {},
		create: {
			slug: "italian",
			label: "Italian",
		},
	});

	const spanishCuisine = await prisma.cuisine.upsert({
		where: { slug: "spanish" },
		update: {},
		create: {
			slug: "spanish",
			label: "Spanish",
		},
	});

	await prisma.user.upsert({
		where: { email: "client@example.com" },
		update: {},
		create: {
			supabaseUid: "client-supabase-uid-123",
			email: "client@example.com",
			name: "First Client",
			role: $Enums.Role.CLIENT,
		},
	});

	await prisma.user.upsert({
		where: { email: "chef@example.com" },
		update: {},
		create: {
			supabaseUid: "chef-supabase-uid-456",
			email: "chef@example.com",
			name: "Chef Pablo",
			role: $Enums.Role.PROFESSIONAL,
			professionalProfile: {
				create: {
					displayName: "Chef Pablo - Italian & Spanish Cuisine",
					bio: "Experienced chef specializing in authentic Italian and Spanish dishes",
					status: $Enums.ProfileStatus.PUBLISHED,
					publicSlug: "chef-pablo",
					minPriceCents: 5000,
					maxPriceCents: 15000,
					cuisines: {
						create: [{ cuisineId: italianCuisine.id }, { cuisineId: spanishCuisine.id }],
					},
					menus: {
						create: [
							{
								title: "Italian Family Feast",
								description: "Traditional Italian dishes perfect for family gatherings",
								priceCents: 8000,
							},
							{
								title: "Spanish Tapas Experience",
								description: "Authentic Spanish tapas selection",
								priceCents: 6500,
							},
						],
					},
				},
			},
		},
	});

	await prisma.user.upsert({
		where: { email: "admin@example.com" },
		update: {},
		create: {
			supabaseUid: "admin-supabase-uid-789",
			email: "admin@example.com",
			name: "System Admin",
			role: $Enums.Role.ADMIN,
		},
	});

	console.log("Seed complete");
}

main().finally(() => prisma.$disconnect());
