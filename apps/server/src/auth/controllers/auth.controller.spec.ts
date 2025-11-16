import { Test, type TestingModule } from "@nestjs/testing";
import { AuthController } from "./auth.controller";
import { UsersService } from "../../users/users.service";
import { JwksService } from "../services/jwks.service";
import { ConfigService } from "@nestjs/config";
import type { User, ProfessionalProfile, Role, ProfileStatus } from "@prisma/client";

describe("AuthController", () => {
	let controller: AuthController;
	let usersService: jest.Mocked<UsersService>;

	const mockUsersService = {
		upsertFromSupabase: jest.fn(),
		getMeBySupabaseUid: jest.fn(),
	};

	const mockJwksService = {
		verify: jest.fn(),
	};

	const mockConfigService = {
		get: jest.fn(),
	};

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [AuthController],
			providers: [
				{
					provide: UsersService,
					useValue: mockUsersService,
				},
				{
					provide: JwksService,
					useValue: mockJwksService,
				},
				{
					provide: ConfigService,
					useValue: mockConfigService,
				},
			],
		}).compile();

		controller = module.get<AuthController>(AuthController);
		usersService = module.get(UsersService);

		jest.clearAllMocks();
	});

	it("should be defined", () => {
		expect(controller).toBeDefined();
	});

	describe("bootstrap", () => {
		it("should bootstrap user with all user data", async () => {
			const mockUser: Pick<User, "id" | "email" | "name"> = {
				id: "user123",
				email: "test@example.com",
				name: "Test User",
			};
			const currentUser = {
				supabaseUid: "sb123",
				email: "test@example.com",
				name: "Test User",
			};

			usersService.upsertFromSupabase.mockResolvedValue(mockUser as User);

			const result = await controller.bootstrap(currentUser);

			expect(usersService.upsertFromSupabase).toHaveBeenCalledWith({
				supabaseUid: "sb123",
				email: "test@example.com",
				name: "Test User",
			});
			expect(result).toEqual({ ok: true, userId: "user123" });
		});

		it("should bootstrap user with default email when email is not provided", async () => {
			const mockUser: Pick<User, "id" | "email" | "name"> = {
				id: "user123",
				email: "unknown@example.com",
				name: "Test User",
			};
			const currentUser = {
				supabaseUid: "sb123",
				name: "Test User",
			};

			usersService.upsertFromSupabase.mockResolvedValue(mockUser as User);

			const result = await controller.bootstrap(currentUser);

			expect(usersService.upsertFromSupabase).toHaveBeenCalledWith({
				supabaseUid: "sb123",
				email: "unknown@example.com",
				name: "Test User",
			});
			expect(result).toEqual({ ok: true, userId: "user123" });
		});

		it("should bootstrap user without name when not provided", async () => {
			const mockUser: Pick<User, "id" | "email"> = { id: "user123", email: "test@example.com" };
			const currentUser = {
				supabaseUid: "sb123",
				email: "test@example.com",
			};

			usersService.upsertFromSupabase.mockResolvedValue(mockUser as User);

			const result = await controller.bootstrap(currentUser);

			expect(usersService.upsertFromSupabase).toHaveBeenCalledWith({
				supabaseUid: "sb123",
				email: "test@example.com",
				name: undefined,
			});
			expect(result).toEqual({ ok: true, userId: "user123" });
		});
	});

	describe("me", () => {
		it("should return null data when user does not exist", async () => {
			const currentUser = { supabaseUid: "sb123" };

			usersService.getMeBySupabaseUid.mockResolvedValue(null);

			const result = await controller.me(currentUser);

			expect(usersService.getMeBySupabaseUid).toHaveBeenCalledWith("sb123");
			expect(result).toEqual({
				user: null,
				profile: null,
				checklist: null,
			});
		});

		it("should return user data with null profile when profile does not exist", async () => {
			const mockUser: Pick<User, "id" | "email" | "name" | "role"> & { professionalProfile: null } =
				{
					id: "user123",
					email: "test@example.com",
					name: "Test User",
					role: "CLIENT" as Role,
					professionalProfile: null,
				};
			const currentUser = { supabaseUid: "sb123" };

			usersService.getMeBySupabaseUid.mockResolvedValue(
				mockUser as User & { professionalProfile: null },
			);

			const result = await controller.me(currentUser);

			expect(result).toEqual({
				user: {
					id: "user123",
					email: "test@example.com",
					name: "Test User",
					role: "CLIENT",
				},
				profile: {
					id: null,
					status: null,
					slug: null,
				},
				checklist: {
					photo: false,
					video: false,
					cuisines: false,
					menu: false,
					availability: false,
					percent: 0,
				},
			});
		});

		it("should return complete user data with profile and checklist", async () => {
			const mockUser: Pick<User, "id" | "email" | "name" | "role"> & {
				professionalProfile: Pick<
					ProfessionalProfile,
					"id" | "status" | "publicSlug" | "displayName" | "photoUrl" | "introVideoUrl"
				> & {
					cuisines: Array<{
						professionalProfileId: string;
						cuisineId: string;
						cuisine: { id: string; slug: string; label: string };
					}>;
					menus: Array<{
						id: string;
						createdAt: Date;
						updatedAt: Date;
						professionalProfileId: string;
						title: string;
						description: string;
						priceCents: number;
						imageUrl: string | null;
						isActive: boolean;
					}>;
					availability: Array<{
						id: string;
						professionalProfileId: string;
						date: Date;
						isAvailable: boolean;
						notes: string | null;
					}>;
				};
			} = {
				id: "user123",
				email: "test@example.com",
				name: "Test User",
				role: "PROFESSIONAL" as Role,
				professionalProfile: {
					id: "profile123",
					status: "PUBLISHED" as ProfileStatus,
					publicSlug: "test-chef",
					displayName: "Test Chef",
					photoUrl: "http://example.com/photo.jpg",
					introVideoUrl: "http://example.com/video.mp4",
					cuisines: [
						{
							professionalProfileId: "profile123",
							cuisineId: "cuisine1",
							cuisine: { id: "cuisine1", slug: "italian", label: "Italian" },
						},
					],
					menus: [
						{
							id: "menu1",
							createdAt: new Date(),
							updatedAt: new Date(),
							professionalProfileId: "profile123",
							title: "Test Menu",
							description: "Test Description",
							priceCents: 2500,
							imageUrl: null,
							isActive: true,
						},
					],
					availability: [
						{
							id: "avail1",
							professionalProfileId: "profile123",
							date: new Date(),
							isAvailable: true,
							notes: null,
						},
					],
				},
			};
			const currentUser = { supabaseUid: "sb123" };

			usersService.getMeBySupabaseUid.mockResolvedValue(
				mockUser as User & {
					professionalProfile: ProfessionalProfile & {
						cuisines: Array<{
							professionalProfileId: string;
							cuisineId: string;
							cuisine: { id: string; slug: string; label: string };
						}>;
						menus: Array<{
							id: string;
							createdAt: Date;
							updatedAt: Date;
							professionalProfileId: string;
							title: string;
							description: string;
							priceCents: number;
							imageUrl: string | null;
							isActive: boolean;
						}>;
						availability: Array<{
							id: string;
							professionalProfileId: string;
							date: Date;
							isAvailable: boolean;
							notes: string | null;
						}>;
					};
				},
			);

			const result = await controller.me(currentUser);

			expect(result).toEqual({
				user: {
					id: "user123",
					email: "test@example.com",
					name: "Test User",
					role: "PROFESSIONAL",
				},
				profile: {
					id: "profile123",
					status: "PUBLISHED",
					slug: "test-chef",
				},
				checklist: {
					photo: true,
					video: true,
					cuisines: true,
					menu: true,
					availability: true,
					percent: 100,
				},
			});
		});

		it("should calculate correct percentage for partial completion", async () => {
			const mockUser: Pick<User, "id" | "email" | "name" | "role"> & {
				professionalProfile: Pick<
					ProfessionalProfile,
					"id" | "status" | "publicSlug" | "displayName" | "photoUrl" | "introVideoUrl"
				> & {
					cuisines: Array<{
						professionalProfileId: string;
						cuisineId: string;
						cuisine: { id: string; slug: string; label: string };
					}>;
					menus: Array<{
						id: string;
						createdAt: Date;
						updatedAt: Date;
						professionalProfileId: string;
						title: string;
						description: string;
						priceCents: number;
						imageUrl: string | null;
						isActive: boolean;
					}>;
					availability: Array<{
						id: string;
						professionalProfileId: string;
						date: Date;
						isAvailable: boolean;
						notes: string | null;
					}>;
				};
			} = {
				id: "user123",
				email: "test@example.com",
				name: "Test User",
				role: "PROFESSIONAL" as Role,
				professionalProfile: {
					id: "profile123",
					status: "DRAFT" as ProfileStatus,
					publicSlug: null,
					photoUrl: "http://example.com/photo.jpg",
					introVideoUrl: null,
					cuisines: [
						{
							professionalProfileId: "profile123",
							cuisineId: "cuisine1",
							cuisine: { id: "cuisine1", slug: "italian", label: "Italian" },
						},
					],
					menus: [],
					availability: [
						{
							id: "avail1",
							professionalProfileId: "profile123",
							date: new Date(),
							isAvailable: true,
							notes: null,
						},
					],
				},
			};
			const currentUser = { supabaseUid: "sb123" };

			usersService.getMeBySupabaseUid.mockResolvedValue(
				mockUser as User & {
					professionalProfile: ProfessionalProfile & {
						cuisines: Array<{
							professionalProfileId: string;
							cuisineId: string;
							cuisine: { id: string; slug: string; label: string };
						}>;
						menus: Array<{
							id: string;
							createdAt: Date;
							updatedAt: Date;
							professionalProfileId: string;
							title: string;
							description: string;
							priceCents: number;
							imageUrl: string | null;
							isActive: boolean;
						}>;
						availability: Array<{
							id: string;
							professionalProfileId: string;
							date: Date;
							isAvailable: boolean;
							notes: string | null;
						}>;
					};
				},
			);

			const result = await controller.me(currentUser);

			expect(result.checklist).toEqual({
				photo: true,
				video: false,
				cuisines: true,
				menu: false,
				availability: true,
				percent: 50,
			});
		});

		it("should handle empty arrays in profile data", async () => {
			const mockUser: Pick<User, "id" | "email" | "name" | "role"> & {
				professionalProfile: Pick<
					ProfessionalProfile,
					"id" | "status" | "publicSlug" | "displayName" | "photoUrl" | "introVideoUrl"
				> & {
					cuisines: Array<{
						professionalProfileId: string;
						cuisineId: string;
						cuisine: { id: string; slug: string; label: string };
					}>;
					menus: Array<{
						id: string;
						createdAt: Date;
						updatedAt: Date;
						professionalProfileId: string;
						title: string;
						description: string;
						priceCents: number;
						imageUrl: string | null;
						isActive: boolean;
					}>;
					availability: Array<{
						id: string;
						professionalProfileId: string;
						date: Date;
						isAvailable: boolean;
						notes: string | null;
					}>;
				};
			} = {
				id: "user123",
				email: "test@example.com",
				name: "Test User",
				role: "PROFESSIONAL" as Role,
				professionalProfile: {
					id: "profile123",
					status: "DRAFT" as ProfileStatus,
					publicSlug: null,
					photoUrl: null,
					introVideoUrl: null,
					cuisines: [],
					menus: [],
					availability: [],
				},
			};
			const currentUser = { supabaseUid: "sb123" };

			usersService.getMeBySupabaseUid.mockResolvedValue(
				mockUser as User & {
					professionalProfile: ProfessionalProfile & {
						cuisines: Array<{
							professionalProfileId: string;
							cuisineId: string;
							cuisine: { id: string; slug: string; label: string };
						}>;
						menus: Array<{
							id: string;
							createdAt: Date;
							updatedAt: Date;
							professionalProfileId: string;
							title: string;
							description: string;
							priceCents: number;
							imageUrl: string | null;
							isActive: boolean;
						}>;
						availability: Array<{
							id: string;
							professionalProfileId: string;
							date: Date;
							isAvailable: boolean;
							notes: string | null;
						}>;
					};
				},
			);

			const result = await controller.me(currentUser);

			expect(result.checklist).toEqual({
				photo: false,
				video: false,
				cuisines: false,
				menu: false,
				availability: false,
				percent: 0,
			});
		});
	});
});
