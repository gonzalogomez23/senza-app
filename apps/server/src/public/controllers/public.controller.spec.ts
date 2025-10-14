import { Test, type TestingModule } from "@nestjs/testing";
import { NotFoundException } from "@nestjs/common";
import { PublicController } from "./public.controller";
import { PublicService } from "../services/public.service";

describe("PublicController", () => {
	let controller: PublicController;
	let publicService: jest.Mocked<PublicService>;

	const mockPublicService = {
		getProfileBySlug: jest.fn(),
	};

	beforeEach(async () => {
		jest.clearAllMocks();

		const module: TestingModule = await Test.createTestingModule({
			controllers: [PublicController],
			providers: [
				{
					provide: PublicService,
					useValue: mockPublicService,
				},
			],
		}).compile();

		controller = module.get<PublicController>(PublicController);
		publicService = module.get(PublicService);
	});

	it("should be defined", () => {
		expect(controller).toBeDefined();
	});

	describe("getBySlug", () => {
		it("should return profile for valid slug", async () => {
			const slug = "chef-test";
			const mockProfile = {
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
				],
				availability: ["2024-01-01", "2024-01-03"],
				status: "VERIFIED",
			};

			mockPublicService.getProfileBySlug.mockResolvedValue(mockProfile as any);

			const result = await controller.getBySlug(slug);

			expect(publicService.getProfileBySlug).toHaveBeenCalledWith("chef-test");
			expect(result).toEqual(mockProfile);
		});

		it("should handle profile with minimal data", async () => {
			const slug = "minimal-chef";
			const mockProfile = {
				slug: "minimal-chef",
				displayName: "Chef",
				bio: "",
				photoUrl: null,
				introVideoUrl: null,
				videoThumbUrl: null,
				cuisines: [],
				menus: [],
				availability: [],
				status: "VERIFIED",
			};

			mockPublicService.getProfileBySlug.mockResolvedValue(mockProfile as any);

			const result = await controller.getBySlug(slug);

			expect(publicService.getProfileBySlug).toHaveBeenCalledWith("minimal-chef");
			expect(result).toEqual(mockProfile);
		});

		it("should handle profile with special characters in slug", async () => {
			const slug = "chef-test-123";
			const mockProfile = {
				slug: "chef-test-123",
				displayName: "Chef Test 123",
				bio: "Experienced chef with special skills",
				photoUrl: "http://example.com/photo.jpg",
				introVideoUrl: null,
				videoThumbUrl: null,
				cuisines: [{ slug: "fusion", label: "Fusion" }],
				menus: [
					{
						title: "Special Menu",
						description: "A unique menu",
						priceCents: 5000,
						imageUrl: null,
					},
				],
				availability: ["2024-02-01"],
				status: "VERIFIED",
			};

			mockPublicService.getProfileBySlug.mockResolvedValue(mockProfile as any);

			const result = await controller.getBySlug(slug);

			expect(publicService.getProfileBySlug).toHaveBeenCalledWith("chef-test-123");
			expect(result).toEqual(mockProfile);
		});

		it("should propagate NotFoundException when profile not found", async () => {
			const slug = "nonexistent";
			const notFoundError = new NotFoundException("Profile not found");

			mockPublicService.getProfileBySlug.mockRejectedValue(notFoundError);

			await expect(controller.getBySlug(slug)).rejects.toThrow(NotFoundException);
			expect(publicService.getProfileBySlug).toHaveBeenCalledWith("nonexistent");
		});

		it("should propagate NotFoundException when profile not verified", async () => {
			const slug = "unverified-chef";
			const notFoundError = new NotFoundException("Profile not found");

			mockPublicService.getProfileBySlug.mockRejectedValue(notFoundError);

			await expect(controller.getBySlug(slug)).rejects.toThrow(NotFoundException);
			expect(publicService.getProfileBySlug).toHaveBeenCalledWith("unverified-chef");
		});

		it("should handle empty slug gracefully", async () => {
			const slug = "";
			const notFoundError = new NotFoundException("Profile not found");

			mockPublicService.getProfileBySlug.mockRejectedValue(notFoundError);

			await expect(controller.getBySlug(slug)).rejects.toThrow(NotFoundException);
			expect(publicService.getProfileBySlug).toHaveBeenCalledWith("");
		});

		it("should handle slug with whitespace", async () => {
			const slug = "  chef-test  ";
			const mockProfile = {
				slug: "chef-test",
				displayName: "Chef Test",
				bio: "Test chef",
				photoUrl: null,
				introVideoUrl: null,
				videoThumbUrl: null,
				cuisines: [],
				menus: [],
				availability: [],
				status: "VERIFIED",
			};

			mockPublicService.getProfileBySlug.mockResolvedValue(mockProfile as any);

			const result = await controller.getBySlug(slug);

			expect(publicService.getProfileBySlug).toHaveBeenCalledWith("  chef-test  ");
			expect(result).toEqual(mockProfile);
		});

		it("should handle profile with multiple cuisines and menus", async () => {
			const slug = "multi-chef";
			const mockProfile = {
				slug: "multi-chef",
				displayName: "Multi Cuisine Chef",
				bio: "Expert in multiple cuisines",
				photoUrl: "http://example.com/multi.jpg",
				introVideoUrl: "http://example.com/intro.mp4",
				videoThumbUrl: "http://example.com/thumb.jpg",
				cuisines: [
					{ slug: "italian", label: "Italian" },
					{ slug: "french", label: "French" },
					{ slug: "japanese", label: "Japanese" },
				],
				menus: [
					{
						title: "Italian Special",
						description: "Authentic Italian dishes",
						priceCents: 3000,
						imageUrl: "http://example.com/italian.jpg",
					},
					{
						title: "French Delicacy",
						description: "Fine French cuisine",
						priceCents: 4500,
						imageUrl: "http://example.com/french.jpg",
					},
					{
						title: "Japanese Fusion",
						description: "Modern Japanese fusion",
						priceCents: 3500,
						imageUrl: null,
					},
				],
				availability: ["2024-01-15", "2024-01-16", "2024-01-17"],
				status: "VERIFIED",
			};

			mockPublicService.getProfileBySlug.mockResolvedValue(mockProfile as any);

			const result = await controller.getBySlug(slug);

			expect(publicService.getProfileBySlug).toHaveBeenCalledWith("multi-chef");
			expect(result).toEqual(mockProfile);
			expect(result.cuisines).toHaveLength(3);
			expect(result.menus).toHaveLength(3);
			expect(result.availability).toHaveLength(3);
		});
	});
});
