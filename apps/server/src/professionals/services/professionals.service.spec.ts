import { Test, type TestingModule } from "@nestjs/testing";
import { BadRequestException, NotFoundException } from "@nestjs/common";
import { ProfessionalsService } from "./professionals.service";
import { PrismaService } from "../../prisma/prisma.service";
import { UrlSignerService } from "./url-signer.service";

describe("ProfessionalsService", () => {
	let service: ProfessionalsService;
	let prismaService: jest.Mocked<PrismaService>;
	let urlSignerService: jest.Mocked<UrlSignerService>;

	const mockPrismaService = {
		user: {
			findUnique: jest.fn(),
		},
		professionalProfile: {
			findUnique: jest.fn(),
			findMany: jest.fn(),
			create: jest.fn(),
			update: jest.fn(),
		},
		cuisine: {
			findMany: jest.fn(),
		},
		professionalCuisine: {
			deleteMany: jest.fn(),
			createMany: jest.fn(),
		},
		menu: {
			findMany: jest.fn(),
			findUnique: jest.fn(),
			create: jest.fn(),
			update: jest.fn(),
			delete: jest.fn(),
		},
		availability: {
			findMany: jest.fn(),
			findUnique: jest.fn(),
			create: jest.fn(),
			upsert: jest.fn(),
			delete: jest.fn(),
		},
	};

	const mockUrlSignerService = {
		sign: jest.fn(),
	};

	beforeEach(async () => {
		jest.clearAllMocks();

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				ProfessionalsService,
				{
					provide: PrismaService,
					useValue: mockPrismaService,
				},
				{
					provide: UrlSignerService,
					useValue: mockUrlSignerService,
				},
			],
		}).compile();

		service = module.get<ProfessionalsService>(ProfessionalsService);
		prismaService = module.get(PrismaService);
		urlSignerService = module.get(UrlSignerService);
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});

	describe("requireProfessionalsProfile", () => {
		it("should throw NotFoundException when user not found", async () => {
			mockPrismaService.user.findUnique.mockResolvedValue(null);

			await expect(service.requireProfessionalsProfile("nonexistent")).rejects.toThrow(
				NotFoundException,
			);

			expect(mockPrismaService.user.findUnique).toHaveBeenCalledWith({
				where: { supabaseUid: "nonexistent" },
				include: { professionalProfile: true },
			});
		});

		it("should create profile when user exists but no profile", async () => {
			const mockUser = { id: "user123", professionalProfile: null };
			const mockCreatedProfile = { id: "profile123", userId: "user123" };

			mockPrismaService.user.findUnique.mockResolvedValue(mockUser as any);
			mockPrismaService.professionalProfile.create.mockResolvedValue(mockCreatedProfile as any);

			const result = await service.requireProfessionalsProfile("user123");

			expect(mockPrismaService.professionalProfile.create).toHaveBeenCalledWith({
				data: { userId: "user123" },
			});
			expect(result).toEqual({ user: mockUser, profile: mockCreatedProfile });
		});

		it("should return existing profile when it exists", async () => {
			const mockProfile = { id: "profile123", userId: "user123" };
			const mockUser = { id: "user123", professionalProfile: mockProfile };

			mockPrismaService.user.findUnique.mockResolvedValue(mockUser as any);

			const result = await service.requireProfessionalsProfile("user123");

			expect(result).toEqual({ user: mockUser, profile: mockProfile });
		});
	});

	describe("getProfile", () => {
		it("should return professional profile with relations", async () => {
			const mockUser = { id: "user123", professionalProfile: { id: "profile123" } };
			const mockProfile = {
				id: "profile123",
				cuisines: [],
				menus: [],
				availability: [],
			};

			jest
				.spyOn(service, "requireProfessionalsProfile")
				.mockResolvedValue({ user: mockUser, profile: { id: "profile123" } } as any);
			mockPrismaService.professionalProfile.findUnique.mockResolvedValue(mockProfile as any);

			const result = await service.getProfile("user123");

			expect(mockPrismaService.professionalProfile.findUnique).toHaveBeenCalledWith({
				where: { userId: "user123" },
				include: {
					cuisines: { include: { cuisine: true } },
					menus: true,
					availability: true,
				},
			});
			expect(result).toEqual(mockProfile);
		});
	});

	describe("updateProfile", () => {
		it("should update professional profile", async () => {
			const dto = {
				displayName: "Updated Chef",
				bio: "Updated bio",
			};
			const mockUser = { id: "user123", professionalProfile: { id: "profile123" } };
			const mockUpdatedProfile = { id: "profile123", ...dto };

			jest
				.spyOn(service, "requireProfessionalsProfile")
				.mockResolvedValue({ user: mockUser, profile: { id: "profile123" } } as any);
			mockPrismaService.professionalProfile.update.mockResolvedValue(mockUpdatedProfile as any);

			const result = await service.updateProfile("user123", dto);

			expect(mockPrismaService.professionalProfile.update).toHaveBeenCalledWith({
				where: { userId: "user123" },
				data: dto,
			});
			expect(result).toEqual(mockUpdatedProfile);
		});

		it("should throw BadRequestException for invalid price range", async () => {
			const dto = {
				minPriceCents: 5000,
				maxPriceCents: 3000,
			};
			const mockUser = { id: "user123", professionalProfile: { id: "profile123" } };

			jest
				.spyOn(service, "requireProfessionalsProfile")
				.mockResolvedValue({ user: mockUser, profile: { id: "profile123" } } as any);

			await expect(service.updateProfile("user123", dto)).rejects.toThrow(BadRequestException);
		});
	});

	describe("reserveSlug", () => {
		it("should reserve slug successfully", async () => {
			const mockUser = { id: "user123", professionalProfile: { id: "profile123" } };
			const mockUpdatedProfile = { id: "profile123", publicSlug: "chef-test" };

			jest
				.spyOn(service, "requireProfessionalsProfile")
				.mockResolvedValue({ user: mockUser, profile: { id: "profile123" } } as any);
			mockPrismaService.professionalProfile.update.mockResolvedValue(mockUpdatedProfile as any);

			const result = await service.reserveSlug("user123", "Chef Test");

			expect(mockPrismaService.professionalProfile.update).toHaveBeenCalledWith({
				where: { userId: "user123" },
				data: { publicSlug: "chef-test" },
			});
			expect(result).toEqual(mockUpdatedProfile);
		});

		it("should throw BadRequestException for short slug", async () => {
			await expect(service.reserveSlug("user123", "ab")).rejects.toThrow(BadRequestException);
		});
	});

	describe("listCuisines", () => {
		it("should return list of cuisines", async () => {
			const mockCuisines = [
				{ id: "cuisine1", slug: "italian", label: "Italian" },
				{ id: "cuisine2", slug: "french", label: "French" },
			];

			mockPrismaService.cuisine.findMany.mockResolvedValue(mockCuisines as any);

			const result = await service.listCuisines();

			expect(mockPrismaService.cuisine.findMany).toHaveBeenCalledWith({
				orderBy: { label: "asc" },
			});
			expect(result).toEqual(mockCuisines);
		});
	});

	describe("setCuisines", () => {
		it("should set cuisines successfully", async () => {
			const cuisineSlugs = ["italian", "french"];
			const mockUser = { id: "user123", professionalProfile: { id: "profile123" } };
			const mockProfile = { id: "profile123", userId: "user123" };
			const mockCuisines = [
				{ id: "cuisine1", slug: "italian" },
				{ id: "cuisine2", slug: "french" },
			];

			jest
				.spyOn(service, "requireProfessionalsProfile")
				.mockResolvedValue({ user: mockUser, profile: mockProfile } as any);
			mockPrismaService.cuisine.findMany.mockResolvedValue(mockCuisines as any);
			mockPrismaService.professionalCuisine.deleteMany.mockResolvedValue({ count: 0 } as any);
			mockPrismaService.professionalCuisine.createMany.mockResolvedValue({ count: 2 } as any);
			jest.spyOn(service, "getProfile").mockResolvedValue(mockProfile as any);

			const result = await service.setCuisines("user123", cuisineSlugs);

			expect(mockPrismaService.cuisine.findMany).toHaveBeenCalledWith({
				where: { slug: { in: cuisineSlugs } },
			});
			expect(mockPrismaService.professionalCuisine.deleteMany).toHaveBeenCalledWith({
				where: { professionalProfileId: "profile123" },
			});
			expect(result).toEqual(mockProfile);
		});

		it("should throw BadRequestException for invalid cuisines", async () => {
			const cuisineSlugs = ["italian", "nonexistent"];
			const mockUser = { id: "user123", professionalProfile: { id: "profile123" } };
			const mockCuisines = [{ id: "cuisine1", slug: "italian" }];

			jest
				.spyOn(service, "requireProfessionalsProfile")
				.mockResolvedValue({ user: mockUser, profile: { id: "profile123" } } as any);
			mockPrismaService.cuisine.findMany.mockResolvedValue(mockCuisines as any);

			await expect(service.setCuisines("user123", cuisineSlugs)).rejects.toThrow(
				BadRequestException,
			);
		});
	});

	describe("listMenus", () => {
		it("should return list of menus", async () => {
			const mockUser = { id: "user123", professionalProfile: { id: "profile123" } };
			const mockMenus = [
				{
					id: "menu1",
					title: "Test Menu",
					description: "Test Description",
					priceCents: 2500,
				},
			];

			jest
				.spyOn(service, "requireProfessionalsProfile")
				.mockResolvedValue({ user: mockUser, profile: { id: "profile123" } } as any);
			mockPrismaService.menu.findMany.mockResolvedValue(mockMenus as any);

			const result = await service.listMenus("user123");

			expect(mockPrismaService.menu.findMany).toHaveBeenCalledWith({
				where: { professionalProfileId: "profile123" },
				orderBy: { createdAt: "desc" },
			});
			expect(result).toEqual(mockMenus);
		});
	});

	describe("createMenu", () => {
		it("should create menu successfully", async () => {
			const dto = {
				title: "New Menu",
				description: "New Description",
				priceCents: 3000,
			};
			const mockUser = { id: "user123", professionalProfile: { id: "profile123" } };
			const mockMenu = { id: "menu1", ...dto, professionalProfileId: "profile123" };

			// Mock the private method behavior
			process.env.MIN_PRICE_CENTS = "1000";
			process.env.MAX_PRICE_CENTS = "10000";

			jest
				.spyOn(service, "requireProfessionalsProfile")
				.mockResolvedValue({ user: mockUser, profile: { id: "profile123" } } as any);
			mockPrismaService.professionalProfile.findUnique.mockResolvedValue({
				id: "profile123",
				minPriceCents: null,
				maxPriceCents: null,
			} as any);
			mockPrismaService.menu.create.mockResolvedValue(mockMenu as any);

			const result = await service.createMenu("user123", dto);

			expect(mockPrismaService.menu.create).toHaveBeenCalledWith({
				data: { ...dto, professionalProfileId: "profile123" },
			});
			expect(result).toEqual(mockMenu);
		});
	});

	describe("updateMenu", () => {
		it("should update menu successfully", async () => {
			const dto = { title: "Updated Menu", description: "Updated Description", priceCents: 3500 };
			const mockUser = { id: "user123", professionalProfile: { id: "profile123" } };
			const mockExistingMenu = { id: "menu1", professionalProfileId: "profile123" };
			const mockMenu = { id: "menu1", professionalProfileId: "profile123", ...dto };

			// Mock price bounds
			process.env.MIN_PRICE_CENTS = "1000";
			process.env.MAX_PRICE_CENTS = "10000";

			jest
				.spyOn(service, "requireProfessionalsProfile")
				.mockResolvedValue({ user: mockUser, profile: { id: "profile123" } } as any);
			mockPrismaService.professionalProfile.findUnique.mockResolvedValue({
				id: "profile123",
				minPriceCents: null,
				maxPriceCents: null,
			} as any);
			mockPrismaService.menu.findUnique.mockResolvedValue(mockExistingMenu as any);
			mockPrismaService.menu.update.mockResolvedValue(mockMenu as any);

			const result = await service.updateMenu("user123", "menu1", dto);

			expect(mockPrismaService.menu.update).toHaveBeenCalledWith({
				where: { id: "menu1" },
				data: dto,
			});
			expect(result).toEqual(mockMenu);
		});
	});

	describe("deleteMenu", () => {
		it("should delete menu successfully", async () => {
			const mockUser = { id: "user123", professionalProfile: { id: "profile123" } };
			const mockExistingMenu = { id: "menu1", professionalProfileId: "profile123" };

			jest
				.spyOn(service, "requireProfessionalsProfile")
				.mockResolvedValue({ user: mockUser, profile: { id: "profile123" } } as any);
			mockPrismaService.menu.findUnique.mockResolvedValue(mockExistingMenu as any);
			mockPrismaService.menu.delete.mockResolvedValue({ id: "menu1" } as any);

			const result = await service.deleteMenu("user123", "menu1");

			expect(mockPrismaService.menu.delete).toHaveBeenCalledWith({
				where: { id: "menu1" },
			});
			expect(result).toEqual({ ok: true });
		});
	});

	describe("getAvailability", () => {
		it("should return availability within date range", async () => {
			const mockUser = { id: "user123", professionalProfile: { id: "profile123" } };
			const mockAvailability = [
				{ id: "avail1", date: new Date("2024-01-01"), isAvailable: true },
				{ id: "avail2", date: new Date("2024-01-02"), isAvailable: false },
			];

			jest
				.spyOn(service, "requireProfessionalsProfile")
				.mockResolvedValue({ user: mockUser, profile: { id: "profile123" } } as any);
			mockPrismaService.availability.findMany.mockResolvedValue(mockAvailability as any);

			const result = await service.getAvailability("user123", "2024-01-01", "2024-01-02");

			expect(mockPrismaService.availability.findMany).toHaveBeenCalledWith({
				where: {
					professionalProfileId: "profile123",
					date: {
						gte: new Date("2024-01-01T00:00:00.000Z"),
						lte: new Date("2024-01-02T00:00:00.000Z"),
					},
				},
				orderBy: { date: "asc" },
			});
			expect(result).toEqual(mockAvailability);
		});
	});

	describe("upsertAvailability", () => {
		it("should upsert availability successfully", async () => {
			const dto = { date: "2024-01-01", isAvailable: true };
			const mockUser = { id: "user123", professionalProfile: { id: "profile123" } };
			const mockAvailability = { id: "avail1", date: new Date("2024-01-01"), isAvailable: true };

			jest
				.spyOn(service, "requireProfessionalsProfile")
				.mockResolvedValue({ user: mockUser, profile: { id: "profile123" } } as any);
			mockPrismaService.availability.findUnique.mockResolvedValue(null);
			mockPrismaService.availability.create.mockResolvedValue(mockAvailability as any);

			const result = await service.upsertAvailability("user123", dto);

			expect(mockPrismaService.availability.create).toHaveBeenCalledWith({
				data: {
					professionalProfileId: "profile123",
					date: new Date("2024-01-01T00:00:00.000Z"),
					isAvailable: true,
					notes: null,
				},
			});
			expect(result).toEqual(mockAvailability);
		});
	});

	describe("deleteAvailability", () => {
		it("should delete availability successfully", async () => {
			const mockUser = { id: "user123", professionalProfile: { id: "profile123" } };
			const mockExistingAvailability = { id: "avail1", professionalProfileId: "profile123" };

			jest
				.spyOn(service, "requireProfessionalsProfile")
				.mockResolvedValue({ user: mockUser, profile: { id: "profile123" } } as any);
			mockPrismaService.availability.findUnique.mockResolvedValue(mockExistingAvailability as any);
			mockPrismaService.availability.delete.mockResolvedValue({ id: "avail1" } as any);

			const result = await service.deleteAvailability("user123", "avail1");

			expect(mockPrismaService.availability.delete).toHaveBeenCalledWith({
				where: { id: "avail1" },
			});
			expect(result).toEqual({ ok: true });
		});
	});

	describe("publishProfile", () => {
		it("should publish profile successfully when requirements met", async () => {
			const mockUser = { id: "user123", professionalProfile: { id: "profile123" } };
			const mockProfile = {
				id: "profile123",
				displayName: "Chef Test",
				bio: "Experienced chef",
				photoUrl: "http://example.com/photo.jpg",
				introVideoUrl: "http://example.com/video.mp4",
				publicSlug: "chef-test",
				cuisines: [{ id: "cuisine1" }],
				menus: [{ id: "menu1", isActive: true }],
				availability: [{ id: "avail1" }],
			};
			const mockUpdatedProfile = { ...mockProfile, status: "PUBLISHED" };

			jest
				.spyOn(service, "requireProfessionalsProfile")
				.mockResolvedValue({ user: mockUser, profile: { id: "profile123" } } as any);
			mockPrismaService.professionalProfile.findUnique.mockResolvedValue(mockProfile as any);
			mockPrismaService.professionalProfile.update.mockResolvedValue(mockUpdatedProfile as any);

			const result = await service.publishProfile("user123");

			expect(mockPrismaService.professionalProfile.update).toHaveBeenCalledWith({
				where: { id: "profile123" },
				data: { status: "PUBLISHED" },
			});
			expect(result).toEqual({ ok: true, status: "PUBLISHED" });
		});

		it("should throw BadRequestException when requirements not met", async () => {
			const mockUser = { id: "user123", professionalProfile: { id: "profile123" } };
			const mockProfile = {
				id: "profile123",
				photoUrl: null,
				introVideoUrl: null,
				cuisines: [],
				menus: [],
				availability: [],
			};

			jest
				.spyOn(service, "requireProfessionalsProfile")
				.mockResolvedValue({ user: mockUser, profile: { id: "profile123" } } as any);
			mockPrismaService.professionalProfile.findUnique.mockResolvedValue(mockProfile as any);

			await expect(service.publishProfile("user123")).rejects.toThrow(BadRequestException);
		});
	});

	describe("verifyProfile", () => {
		it("should verify profile successfully", async () => {
			const mockAdmin = { id: "admin123", role: "ADMIN" };
			const mockUpdatedProfile = { id: "profile123", status: "VERIFIED" };

			mockPrismaService.user.findUnique.mockResolvedValue(mockAdmin as any);
			mockPrismaService.professionalProfile.update.mockResolvedValue(mockUpdatedProfile as any);

			const result = await service.verifyProfile("admin123", "profile123");

			expect(mockPrismaService.professionalProfile.update).toHaveBeenCalledWith({
				where: { id: "profile123" },
				data: {
					status: "VERIFIED",
					verifiedAt: expect.any(Date),
					verifiedById: "admin123",
				},
			});
			expect(result).toEqual({ ok: true, status: "VERIFIED" });
		});
	});

	describe("unverifyProfile", () => {
		it("should unverify profile successfully", async () => {
			const mockAdmin = { id: "admin123", role: "ADMIN" };
			const mockUpdatedProfile = { id: "profile123", status: "PUBLISHED" };

			mockPrismaService.user.findUnique.mockResolvedValue(mockAdmin as any);
			mockPrismaService.professionalProfile.update.mockResolvedValue(mockUpdatedProfile as any);

			const result = await service.unverifyProfile("admin123", "profile123");

			expect(mockPrismaService.professionalProfile.update).toHaveBeenCalledWith({
				where: { id: "profile123" },
				data: {
					status: "PUBLISHED",
					verifiedAt: null,
					verifiedById: null,
				},
			});
			expect(result).toEqual({ ok: true, status: "PUBLISHED" });
		});
	});

	describe("listPending", () => {
		it("should return pending profiles", async () => {
			const mockProfiles = [
				{
					id: "profile1",
					displayName: "Chef One",
					status: "PUBLISHED",
					user: { name: "John Doe", email: "john@example.com" },
				},
				{
					id: "profile2",
					displayName: "Chef Two",
					status: "PUBLISHED",
					user: { name: "Jane Doe", email: "jane@example.com" },
				},
			];

			mockPrismaService.professionalProfile.findMany.mockResolvedValue(mockProfiles as any);

			const result = await service.listPending();

			expect(mockPrismaService.professionalProfile.findMany).toHaveBeenCalledWith({
				where: { status: "PUBLISHED" },
				select: {
					id: true,
					displayName: true,
					photoUrl: true,
					publicSlug: true,
					createdAt: true,
					user: {
						select: {
							name: true,
							email: true,
						},
					},
				},
				orderBy: { createdAt: "asc" },
			});
			expect(result).toEqual(mockProfiles);
		});
	});
});
