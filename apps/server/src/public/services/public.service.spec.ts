import { Test, type TestingModule } from "@nestjs/testing";
import { NotFoundException } from "@nestjs/common";
import { PublicService } from "./public.service";
import { PrismaService } from "../../prisma/prisma.service";

describe("PublicService", () => {
	let service: PublicService;
	let prismaService: jest.Mocked<PrismaService>;

	const mockPrismaService = {
		professionalProfile: {
			findUnique: jest.fn(),
		},
	};

	beforeEach(async () => {
		jest.clearAllMocks();

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				PublicService,
				{
					provide: PrismaService,
					useValue: mockPrismaService,
				},
			],
		}).compile();

		service = module.get<PublicService>(PublicService);
		prismaService = module.get(PrismaService);
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});

	describe("getProfileBySlug", () => {
		it("should return profile when found and verified", async () => {
			const slug = "chef-test";
			const mockProfile = {
				publicSlug: "chef-test",
				displayName: "Chef Test",
				bio: "Experienced chef",
				photoUrl: "http://example.com/photo.jpg",
				introVideoUrl: "http://example.com/video.mp4",
				videoThumbUrl: "http://example.com/thumb.jpg",
				status: "VERIFIED",
				user: {
					name: "John Doe",
				},
				cuisines: [
					{
						cuisine: {
							slug: "italian",
							label: "Italian",
						},
					},
					{
						cuisine: {
							slug: "french",
							label: "French",
						},
					},
				],
				menus: [
					{
						title: "Pasta Special",
						description: "Fresh homemade pasta",
						priceCents: 2500,
						imageUrl: "http://example.com/pasta.jpg",
					},
					{
						title: "Pizza Margherita",
						description: "Classic Italian pizza",
						priceCents: 1800,
						imageUrl: null,
					},
				],
				availability: [
					{
						date: new Date("2024-01-01T00:00:00.000Z"),
						isAvailable: true,
					},
					{
						date: new Date("2024-01-02T00:00:00.000Z"),
						isAvailable: false,
					},
					{
						date: new Date("2024-01-03T00:00:00.000Z"),
						isAvailable: true,
					},
				],
			};

			mockPrismaService.professionalProfile.findUnique.mockResolvedValue(mockProfile as any);

			const result = await service.getProfileBySlug(slug);

			expect(prismaService.professionalProfile.findUnique).toHaveBeenCalledWith({
				where: { publicSlug: slug },
				include: {
					user: true,
					cuisines: { include: { cuisine: true } },
					menus: { where: { isActive: true }, orderBy: { createdAt: "asc" } },
					availability: { orderBy: { date: "asc" } },
				},
			});

			expect(result).toEqual({
				slug: "chef-test",
				displayName: "Chef Test",
				bio: "Experienced chef",
				photoUrl: "http://example.com/photo.jpg",
				introVideoUrl: "http://example.com/video.mp4",
				videoThumbUrl: "http://example.com/thumb.jpg",
				cuisines: [
					{ slug: "italian", label: "Italian" },
					{ slug: "french", label: "French" },
				],
				menus: [
					{
						title: "Pasta Special",
						description: "Fresh homemade pasta",
						priceCents: 2500,
						imageUrl: "http://example.com/pasta.jpg",
					},
					{
						title: "Pizza Margherita",
						description: "Classic Italian pizza",
						priceCents: 1800,
						imageUrl: null,
					},
				],
				availability: ["2024-01-01", "2024-01-03"],
				status: "VERIFIED",
			});
		});

		it("should use fallback display name when displayName and user.name are null", async () => {
			const slug = "chef-test";
			const mockProfile = {
				publicSlug: "chef-test",
				displayName: null,
				bio: null,
				photoUrl: null,
				introVideoUrl: null,
				videoThumbUrl: null,
				status: "VERIFIED",
				user: {
					name: null,
				},
				cuisines: [],
				menus: [],
				availability: [],
			};

			mockPrismaService.professionalProfile.findUnique.mockResolvedValue(mockProfile as any);

			const result = await service.getProfileBySlug(slug);

			expect(result.displayName).toBe("Chef");
			expect(result.bio).toBe("");
		});

		it("should use user.name when displayName is null", async () => {
			const slug = "chef-test";
			const mockProfile = {
				publicSlug: "chef-test",
				displayName: null,
				bio: "Great chef",
				photoUrl: null,
				introVideoUrl: null,
				videoThumbUrl: null,
				status: "VERIFIED",
				user: {
					name: "John Doe",
				},
				cuisines: [],
				menus: [],
				availability: [],
			};

			mockPrismaService.professionalProfile.findUnique.mockResolvedValue(mockProfile as any);

			const result = await service.getProfileBySlug(slug);

			expect(result.displayName).toBe("John Doe");
		});

		it("should throw NotFoundException when profile not found", async () => {
			const slug = "nonexistent";
			mockPrismaService.professionalProfile.findUnique.mockResolvedValue(null);

			await expect(service.getProfileBySlug(slug)).rejects.toThrow(NotFoundException);

			expect(prismaService.professionalProfile.findUnique).toHaveBeenCalledWith({
				where: { publicSlug: slug },
				include: {
					user: true,
					cuisines: { include: { cuisine: true } },
					menus: { where: { isActive: true }, orderBy: { createdAt: "asc" } },
					availability: { orderBy: { date: "asc" } },
				},
			});
		});

		it("should throw NotFoundException when profile status is not VERIFIED", async () => {
			const slug = "chef-test";
			const mockProfile = {
				publicSlug: "chef-test",
				displayName: "Chef Test",
				status: "PUBLISHED",
				user: { name: "John Doe" },
				cuisines: [],
				menus: [],
				availability: [],
			};

			mockPrismaService.professionalProfile.findUnique.mockResolvedValue(mockProfile as any);

			await expect(service.getProfileBySlug(slug)).rejects.toThrow(NotFoundException);
		});

		it("should filter out unavailable dates from availability", async () => {
			const slug = "chef-test";
			const mockProfile = {
				publicSlug: "chef-test",
				displayName: "Chef Test",
				bio: "Great chef",
				photoUrl: null,
				introVideoUrl: null,
				videoThumbUrl: null,
				status: "VERIFIED",
				user: { name: "John Doe" },
				cuisines: [],
				menus: [],
				availability: [
					{
						date: new Date("2024-01-01T00:00:00.000Z"),
						isAvailable: true,
					},
					{
						date: new Date("2024-01-02T00:00:00.000Z"),
						isAvailable: false,
					},
					{
						date: new Date("2024-01-03T00:00:00.000Z"),
						isAvailable: true,
					},
				],
			};

			mockPrismaService.professionalProfile.findUnique.mockResolvedValue(mockProfile as any);

			const result = await service.getProfileBySlug(slug);

			expect(result.availability).toEqual(["2024-01-01", "2024-01-03"]);
		});

		it("should handle empty availability array", async () => {
			const slug = "chef-test";
			const mockProfile = {
				publicSlug: "chef-test",
				displayName: "Chef Test",
				bio: "Great chef",
				photoUrl: null,
				introVideoUrl: null,
				videoThumbUrl: null,
				status: "VERIFIED",
				user: { name: "John Doe" },
				cuisines: [],
				menus: [],
				availability: [],
			};

			mockPrismaService.professionalProfile.findUnique.mockResolvedValue(mockProfile as any);

			const result = await service.getProfileBySlug(slug);

			expect(result.availability).toEqual([]);
		});
	});
});
