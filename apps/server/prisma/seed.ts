import { PrismaClient, UserRole, BookingStatus } from "./generated/prisma/client";
const prisma = new PrismaClient();

async function main() {
	const client = await prisma.user.upsert({
		where: { email: "client@example.com" },
		update: {},
		create: {
			email: "client@example.com",
			name: "First Client",
			role: UserRole.CLIENT,
			clientProfile: { create: { city: "Dublin", phone: "+353600000000" } },
		},
	});

	const chef = await prisma.user.upsert({
		where: { email: "chef@example.com" },
		update: {},
		create: {
			email: "chef@example.com",
			name: "Chef Pablo",
			role: UserRole.PROFESSIONAL,
			chefProfile: {
				create: { baseCity: "Dublin", cuisineTags: ["Italian", "Tapas"], hourlyRate: 5000 },
			},
		},
	});

	await prisma.booking.create({
		data: {
			status: BookingStatus.PENDING,
			date: new Date(Date.now() + 7 * 24 * 3600 * 1000),
			location: "Client Home, Dublin",
			guestCount: 6,
			subtotalCents: 25000,
			feeCents: 0,
			totalCents: 25000,
			clientId: client.id,
			chefId: chef.id,
		},
	});

	console.log("Seed complete");
}

main().finally(() => prisma.$disconnect());
