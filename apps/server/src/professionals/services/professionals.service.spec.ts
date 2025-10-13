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
			create: jest.fn(),
			update: jest.fn(),
			delete: jest.fn(),
		},
		availability: {
			findMany: jest.fn(),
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
});
