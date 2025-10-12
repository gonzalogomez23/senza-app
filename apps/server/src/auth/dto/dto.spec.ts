import { plainToInstance } from "class-transformer";
import { BootstrapResponseDto } from "./bootstrap.response";
import { ChecklistDto } from "./checklist.dto";
import { ErrorResponseDto } from "./error.response";
import { MeResponseDto } from "./me.response";
import { ProfileDto } from "./profile.dto";
import { UserDto } from "./user.dto";

describe("Auth DTOs", () => {
	describe("BootstrapResponseDto", () => {
		it("should create instance with valid data", () => {
			const data = {
				ok: true,
				userId: "user123",
			};

			const dto = plainToInstance(BootstrapResponseDto, data);

			expect(dto.ok).toBe(true);
			expect(dto.userId).toBe("user123");
		});

		it("should handle boolean ok field", () => {
			const trueData = { ok: true, userId: "user123" };
			const falseData = { ok: false, userId: "user123" };

			const trueDto = plainToInstance(BootstrapResponseDto, trueData);
			const falseDto = plainToInstance(BootstrapResponseDto, falseData);

			expect(trueDto.ok).toBe(true);
			expect(falseDto.ok).toBe(false);
		});
	});

	describe("ChecklistDto", () => {
		it("should create instance with all fields", () => {
			const data = {
				photo: true,
				video: false,
				cuisines: true,
				menu: false,
				availability: true,
				percent: 60,
			};

			const dto = plainToInstance(ChecklistDto, data);

			expect(dto.photo).toBe(true);
			expect(dto.video).toBe(false);
			expect(dto.cuisines).toBe(true);
			expect(dto.menu).toBe(false);
			expect(dto.availability).toBe(true);
			expect(dto.percent).toBe(60);
		});

		it("should handle percent boundaries", () => {
			const minData = {
				photo: false,
				video: false,
				cuisines: false,
				menu: false,
				availability: false,
				percent: 0,
			};
			const maxData = {
				photo: true,
				video: true,
				cuisines: true,
				menu: true,
				availability: true,
				percent: 100,
			};

			const minDto = plainToInstance(ChecklistDto, minData);
			const maxDto = plainToInstance(ChecklistDto, maxData);

			expect(minDto.percent).toBe(0);
			expect(maxDto.percent).toBe(100);
		});
	});

	describe("ErrorResponseDto", () => {
		it("should create instance with error fields", () => {
			const data = {
				statusCode: 401,
				error: "Unauthorized",
				message: "Invalid token",
			};

			const dto = plainToInstance(ErrorResponseDto, data);

			expect(dto.statusCode).toBe(401);
			expect(dto.error).toBe("Unauthorized");
			expect(dto.message).toBe("Invalid token");
		});

		it("should handle different status codes", () => {
			const codes = [400, 401, 403, 404, 500];

			codes.forEach((code) => {
				const data = { statusCode: code, error: "Error", message: "Message" };
				const dto = plainToInstance(ErrorResponseDto, data);
				expect(dto.statusCode).toBe(code);
			});
		});
	});

	describe("UserDto", () => {
		it("should create instance with all user fields", () => {
			const data = {
				id: "user123",
				email: "test@example.com",
				name: "Test User",
				role: "CLIENT",
			};

			const dto = plainToInstance(UserDto, data);

			expect(dto.id).toBe("user123");
			expect(dto.email).toBe("test@example.com");
			expect(dto.name).toBe("Test User");
			expect(dto.role).toBe("CLIENT");
		});

		it("should handle different roles", () => {
			const roles = ["CLIENT", "PROFESSIONAL", "ADMIN"];

			roles.forEach((role) => {
				const data = { id: "user123", email: "test@example.com", name: "Test", role };
				const dto = plainToInstance(UserDto, data);
				expect(dto.role).toBe(role);
			});
		});

		it("should handle optional name field", () => {
			const data = {
				id: "user123",
				email: "test@example.com",
				role: "CLIENT",
			};

			const dto = plainToInstance(UserDto, data);

			expect(dto.id).toBe("user123");
			expect(dto.email).toBe("test@example.com");
			expect(dto.name).toBeUndefined();
			expect(dto.role).toBe("CLIENT");
		});
	});

	describe("ProfileDto", () => {
		it("should create instance with all profile fields", () => {
			const data = {
				id: "profile123",
				status: "PUBLISHED",
				slug: "test-chef",
			};

			const dto = plainToInstance(ProfileDto, data);

			expect(dto.id).toBe("profile123");
			expect(dto.status).toBe("PUBLISHED");
			expect(dto.slug).toBe("test-chef");
		});

		it("should handle different statuses", () => {
			const statuses = ["DRAFT", "PUBLISHED", "VERIFIED"];

			statuses.forEach((status) => {
				const data = { id: "profile123", status, slug: "test" };
				const dto = plainToInstance(ProfileDto, data);
				expect(dto.status).toBe(status);
			});
		});

		it("should handle nullable fields", () => {
			const data = {
				id: null,
				status: null,
				slug: null,
			};

			const dto = plainToInstance(ProfileDto, data);

			expect(dto.id).toBeNull();
			expect(dto.status).toBeNull();
			expect(dto.slug).toBeNull();
		});
	});

	describe("MeResponseDto", () => {
		it("should create instance with all fields", () => {
			const data = {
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
					menu: false,
					availability: true,
					percent: 80,
				},
			};

			const dto = plainToInstance(MeResponseDto, data);

			expect(dto.user).toBeDefined();
			expect(dto.user!.id).toBe("user123");
			expect(dto.profile).toBeDefined();
			expect(dto.profile!.id).toBe("profile123");
			expect(dto.checklist).toBeDefined();
			expect(dto.checklist!.percent).toBe(80);
		});

		it("should handle null user scenario", () => {
			const data = {
				user: null,
				profile: null,
				checklist: null,
			};

			const dto = plainToInstance(MeResponseDto, data);

			expect(dto.user).toBeNull();
			expect(dto.profile).toBeNull();
			expect(dto.checklist).toBeNull();
		});

		it("should handle partial data", () => {
			const data = {
				user: {
					id: "user123",
					email: "test@example.com",
					role: "CLIENT",
				},
				profile: null,
				checklist: {
					photo: false,
					video: false,
					cuisines: false,
					menu: false,
					availability: false,
					percent: 0,
				},
			};

			const dto = plainToInstance(MeResponseDto, data);

			expect(dto.user).toBeDefined();
			expect(dto.user!.name).toBeUndefined();
			expect(dto.profile).toBeNull();
			expect(dto.checklist).toBeDefined();
			expect(dto.checklist!.percent).toBe(0);
		});
	});
});
