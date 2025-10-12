import { Test, type TestingModule } from "@nestjs/testing";
import { ProfessionalsController } from "./professionals.controller";
import { ProfessionalsService } from "../services/professionals.service";
import { JwksService } from "../../auth/services/jwks.service";

describe("ProfessionalsController", () => {
	let controller: ProfessionalsController;
	let professionalsService: jest.Mocked<ProfessionalsService>;

	const mockProfessionalsService = {
		getProfile: jest.fn(),
		updateProfile: jest.fn(),
		reserveSlug: jest.fn(),
		publishProfile: jest.fn(),
		listCuisines: jest.fn(),
		setCuisines: jest.fn(),
		listMenus: jest.fn(),
		createMenu: jest.fn(),
		updateMenu: jest.fn(),
		deleteMenu: jest.fn(),
		getAvailability: jest.fn(),
		upsertAvailability: jest.fn(),
		deleteAvailability: jest.fn(),
	};

	const mockJwksService = {
		verify: jest.fn(),
	};

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [ProfessionalsController],
			providers: [
				{
					provide: ProfessionalsService,
					useValue: mockProfessionalsService,
				},
				{
					provide: JwksService,
					useValue: mockJwksService,
				},
			],
		}).compile();

		controller = module.get<ProfessionalsController>(ProfessionalsController);
		professionalsService = module.get(ProfessionalsService);

		jest.clearAllMocks();
	});

	it("should be defined", () => {
		expect(controller).toBeDefined();
	});

	describe("getProfile", () => {
		it("should get professional profile", async () => {
			const currentUser = { supabaseUid: "sb123" };
			const mockProfile = {
				id: "profile123",
				status: "DRAFT",
				publicSlug: null,
			};

			professionalsService.getProfile.mockResolvedValue(mockProfile as any);

			const result = await controller.getProfile(currentUser);

			expect(professionalsService.getProfile).toHaveBeenCalledWith("sb123");
			expect(result).toEqual(mockProfile);
		});
	});

	describe("updateProfile", () => {
		it("should update professional profile", async () => {
			const currentUser = { supabaseUid: "sb123" };
			const dto = {
				displayName: "Chef Test",
				bio: "Experienced chef",
			};
			const mockProfile = { id: "profile123", displayName: "Chef Test" };

			professionalsService.updateProfile.mockResolvedValue(mockProfile as any);

			const result = await controller.updateProfile(currentUser, dto);

			expect(professionalsService.updateProfile).toHaveBeenCalledWith("sb123", dto);
			expect(result).toEqual(mockProfile);
		});
	});

	describe("reserveSlug", () => {
		it("should reserve slug", async () => {
			const currentUser = { supabaseUid: "sb123" };
			const dto = { slug: "chef-test" };
			const mockProfile = { id: "profile123", publicSlug: "chef-test" };

			professionalsService.reserveSlug.mockResolvedValue(mockProfile as any);

			const result = await controller.reserveSlug(currentUser, dto);

			expect(professionalsService.reserveSlug).toHaveBeenCalledWith("sb123", "chef-test");
			expect(result).toEqual(mockProfile);
		});
	});

	describe("publish", () => {
		it("should publish profile", async () => {
			const currentUser = { supabaseUid: "sb123" };
			const mockResponse = { ok: true, status: "PUBLISHED" as const };

			professionalsService.publishProfile.mockResolvedValue(mockResponse);

			const result = await controller.publish(currentUser);

			expect(professionalsService.publishProfile).toHaveBeenCalledWith("sb123");
			expect(result).toEqual(mockResponse);
		});
	});

	describe("listCuisines", () => {
		it("should list cuisines", async () => {
			const mockCuisines = [
				{ id: "cuisine1", slug: "italian", label: "Italian" },
				{ id: "cuisine2", slug: "french", label: "French" },
			];

			professionalsService.listCuisines.mockResolvedValue(mockCuisines as any);

			const result = await controller.listCuisines();

			expect(professionalsService.listCuisines).toHaveBeenCalled();
			expect(result).toEqual(mockCuisines);
		});
	});

	describe("setCuisines", () => {
		it("should set cuisines", async () => {
			const currentUser = { supabaseUid: "sb123" };
			const dto = { cuisineSlugs: ["italian", "french"] };
			const mockProfile = { id: "profile123", cuisines: [] };

			professionalsService.setCuisines.mockResolvedValue(mockProfile as any);

			const result = await controller.setCuisines(currentUser, dto);

			expect(professionalsService.setCuisines).toHaveBeenCalledWith("sb123", ["italian", "french"]);
			expect(result).toEqual(mockProfile);
		});
	});

	describe("listMenus", () => {
		it("should list menus", async () => {
			const currentUser = { supabaseUid: "sb123" };
			const mockMenus = [
				{
					id: "menu1",
					title: "Test Menu",
					description: "Test Description",
					priceCents: 2500,
					imageUrl: null,
					isActive: true,
				},
			];

			professionalsService.listMenus.mockResolvedValue(mockMenus as any);

			const result = await controller.listMenus(currentUser);

			expect(professionalsService.listMenus).toHaveBeenCalledWith("sb123");
			expect(result).toEqual(mockMenus);
		});
	});

	describe("createMenu", () => {
		it("should create menu", async () => {
			const currentUser = { supabaseUid: "sb123" };
			const dto = {
				title: "New Menu",
				description: "New Description",
				priceCents: 3000,
				imageUrl: "http://example.com/image.jpg",
			};
			const mockMenu = { id: "menu2", ...dto, isActive: true };

			professionalsService.createMenu.mockResolvedValue(mockMenu as any);

			const result = await controller.createMenu(currentUser, dto);

			expect(professionalsService.createMenu).toHaveBeenCalledWith("sb123", dto);
			expect(result).toEqual(mockMenu);
		});
	});

	describe("updateMenu", () => {
		it("should update menu", async () => {
			const currentUser = { supabaseUid: "sb123" };
			const menuId = "menu1";
			const dto = {
				title: "Updated Menu",
				description: "Updated Description",
				priceCents: 3500,
			};
			const mockMenu = { id: menuId, ...dto };

			professionalsService.updateMenu.mockResolvedValue(mockMenu as any);

			const result = await controller.updateMenu(currentUser, menuId, dto);

			expect(professionalsService.updateMenu).toHaveBeenCalledWith("sb123", menuId, dto);
			expect(result).toEqual(mockMenu);
		});
	});

	describe("deleteMenu", () => {
		it("should delete menu", async () => {
			const currentUser = { supabaseUid: "sb123" };
			const menuId = "menu1";
			const mockMenu = { id: menuId };

			professionalsService.deleteMenu.mockResolvedValue(mockMenu as any);

			const result = await controller.deleteMenu(currentUser, menuId);

			expect(professionalsService.deleteMenu).toHaveBeenCalledWith("sb123", menuId);
			expect(result).toEqual(mockMenu);
		});
	});

	describe("getAvailability", () => {
		it("should get availability", async () => {
			const currentUser = { supabaseUid: "sb123" };
			const query = { from: "2023-10-01", to: "2023-10-31" };
			const mockAvailability = [
				{
					id: "avail1",
					date: new Date("2023-10-01"),
					isAvailable: true,
					notes: null,
				},
			];

			professionalsService.getAvailability.mockResolvedValue(mockAvailability as any);

			const result = await controller.getAvailability(currentUser, query);

			expect(professionalsService.getAvailability).toHaveBeenCalledWith(
				"sb123",
				"2023-10-01",
				"2023-10-31",
			);
			expect(result).toEqual(mockAvailability);
		});
	});

	describe("upsertAvailability", () => {
		it("should upsert availability", async () => {
			const currentUser = { supabaseUid: "sb123" };
			const dto = {
				date: "2023-10-01",
				isAvailable: true,
				notes: "Available all day",
			};
			const mockAvailability = {
				id: "avail1",
				date: new Date("2023-10-01"),
				isAvailable: true,
				notes: "Available all day",
			};

			professionalsService.upsertAvailability.mockResolvedValue(mockAvailability as any);

			const result = await controller.upsertAvailability(currentUser, dto);

			expect(professionalsService.upsertAvailability).toHaveBeenCalledWith("sb123", dto);
			expect(result).toEqual(mockAvailability);
		});
	});

	describe("deleteAvailability", () => {
		it("should delete availability", async () => {
			const currentUser = { supabaseUid: "sb123" };
			const availabilityId = "avail1";
			const mockAvailability = { id: availabilityId };

			professionalsService.deleteAvailability.mockResolvedValue(mockAvailability as any);

			const result = await controller.deleteAvailability(currentUser, availabilityId);

			expect(professionalsService.deleteAvailability).toHaveBeenCalledWith("sb123", availabilityId);
			expect(result).toEqual(mockAvailability);
		});
	});
});
