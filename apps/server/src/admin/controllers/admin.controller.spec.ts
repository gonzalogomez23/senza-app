import { Test, type TestingModule } from "@nestjs/testing";
import { AdminController } from "./admin.controller";
import { ProfessionalsService } from "../../professionals/services/professionals.service";
import { JwtAuthGuard } from "../../auth/guards/jwt-auth.guard";

describe("AdminController", () => {
	let controller: AdminController;
	let professionalsService: jest.Mocked<ProfessionalsService>;

	const mockProfessionalsService = {
		listPending: jest.fn(),
		verifyProfile: jest.fn(),
		unverifyProfile: jest.fn(),
	};

	const mockJwtAuthGuard = {
		canActivate: jest.fn(() => true),
	};

	beforeEach(async () => {
		jest.clearAllMocks();

		const module: TestingModule = await Test.createTestingModule({
			controllers: [AdminController],
			providers: [
				{
					provide: ProfessionalsService,
					useValue: mockProfessionalsService,
				},
			],
		})
			.overrideGuard(JwtAuthGuard)
			.useValue(mockJwtAuthGuard)
			.compile();

		controller = module.get<AdminController>(AdminController);
		professionalsService = module.get(ProfessionalsService);
	});

	it("should be defined", () => {
		expect(controller).toBeDefined();
	});

	describe("pending", () => {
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

			mockProfessionalsService.listPending.mockResolvedValue(mockProfiles as any);

			const result = await controller.pending();

			expect(professionalsService.listPending).toHaveBeenCalledWith();
			expect(result).toEqual(mockProfiles);
		});

		it("should handle empty pending profiles list", async () => {
			mockProfessionalsService.listPending.mockResolvedValue([]);

			const result = await controller.pending();

			expect(professionalsService.listPending).toHaveBeenCalledWith();
			expect(result).toEqual([]);
		});
	});

	describe("verify", () => {
		it("should verify a profile successfully", async () => {
			const mockUser = { supabaseUid: "admin123" };
			const profileId = "profile123";
			const mockResult = { ok: true, status: "VERIFIED" };

			mockProfessionalsService.verifyProfile.mockResolvedValue(mockResult as any);

			const result = await controller.verify(mockUser, profileId);

			expect(professionalsService.verifyProfile).toHaveBeenCalledWith("admin123", "profile123");
			expect(result).toEqual(mockResult);
		});

		it("should handle verification with different admin user", async () => {
			const mockUser = { supabaseUid: "admin456" };
			const profileId = "profile789";
			const mockResult = { ok: true, status: "VERIFIED" };

			mockProfessionalsService.verifyProfile.mockResolvedValue(mockResult as any);

			const result = await controller.verify(mockUser, profileId);

			expect(professionalsService.verifyProfile).toHaveBeenCalledWith("admin456", "profile789");
			expect(result).toEqual(mockResult);
		});
	});

	describe("unverify", () => {
		it("should unverify a profile successfully", async () => {
			const mockUser = { supabaseUid: "admin123" };
			const profileId = "profile123";
			const mockResult = { ok: true, status: "PUBLISHED" };

			mockProfessionalsService.unverifyProfile.mockResolvedValue(mockResult as any);

			const result = await controller.unverify(mockUser, profileId);

			expect(professionalsService.unverifyProfile).toHaveBeenCalledWith("admin123", "profile123");
			expect(result).toEqual(mockResult);
		});

		it("should handle unverification with different admin user", async () => {
			const mockUser = { supabaseUid: "admin456" };
			const profileId = "profile789";
			const mockResult = { ok: true, status: "PUBLISHED" };

			mockProfessionalsService.unverifyProfile.mockResolvedValue(mockResult as any);

			const result = await controller.unverify(mockUser, profileId);

			expect(professionalsService.unverifyProfile).toHaveBeenCalledWith("admin456", "profile789");
			expect(result).toEqual(mockResult);
		});
	});
});
