import { ApiProperty } from "@nestjs/swagger";
import {
	UserDto,
	PendingProfileDto,
	ListPendingResponseDto,
	VerifyProfileResponseDto,
	UnverifyProfileResponseDto,
} from "./admin.response";

describe("Admin Response DTOs", () => {
	describe("UserDto", () => {
		it("should be defined", () => {
			const dto = new UserDto();
			expect(dto).toBeDefined();
		});

		it("should have optional name property", () => {
			const dto = new UserDto();
			dto.name = "John Doe";
			expect(dto.name).toBe("John Doe");

			const emptyDto = new UserDto();
			expect(emptyDto.name).toBeUndefined();
		});

		it("should have optional email property", () => {
			const dto = new UserDto();
			dto.email = "john.doe@example.com";
			expect(dto.email).toBe("john.doe@example.com");

			const emptyDto = new UserDto();
			expect(emptyDto.email).toBeUndefined();
		});

		it("should allow creation with all properties", () => {
			const dto = new UserDto();
			dto.name = "Jane Smith";
			dto.email = "jane.smith@example.com";

			expect(dto.name).toBe("Jane Smith");
			expect(dto.email).toBe("jane.smith@example.com");
		});

		it("should handle null values gracefully", () => {
			const dto = new UserDto();
			dto.name = null as any;
			dto.email = null as any;

			expect(dto.name).toBeNull();
			expect(dto.email).toBeNull();
		});
	});

	describe("PendingProfileDto", () => {
		it("should be defined", () => {
			const dto = new PendingProfileDto();
			expect(dto).toBeDefined();
		});

		it("should have optional id property", () => {
			const dto = new PendingProfileDto();
			dto.id = "clp123abc456def";
			expect(dto.id).toBe("clp123abc456def");

			const emptyDto = new PendingProfileDto();
			expect(emptyDto.id).toBeUndefined();
		});

		it("should have optional publicSlug property", () => {
			const dto = new PendingProfileDto();
			dto.publicSlug = "chef-mario-rossi";
			expect(dto.publicSlug).toBe("chef-mario-rossi");

			dto.publicSlug = null;
			expect(dto.publicSlug).toBeNull();
		});

		it("should have optional displayName property", () => {
			const dto = new PendingProfileDto();
			dto.displayName = "Chef Mario Rossi";
			expect(dto.displayName).toBe("Chef Mario Rossi");

			dto.displayName = null;
			expect(dto.displayName).toBeNull();
		});

		it("should have optional photoUrl property", () => {
			const dto = new PendingProfileDto();
			dto.photoUrl = "https://example.com/chef-photo.jpg";
			expect(dto.photoUrl).toBe("https://example.com/chef-photo.jpg");

			dto.photoUrl = null;
			expect(dto.photoUrl).toBeNull();
		});

		it("should have optional createdAt property", () => {
			const dto = new PendingProfileDto();
			const timestamp = "2024-01-15T10:30:00.000Z";
			dto.createdAt = timestamp;
			expect(dto.createdAt).toBe(timestamp);
		});

		it("should have optional user property", () => {
			const dto = new PendingProfileDto();
			const user = new UserDto();
			user.name = "John Doe";
			user.email = "john@example.com";

			dto.user = user;
			expect(dto.user).toBe(user);
			expect(dto.user?.name).toBe("John Doe");
			expect(dto.user?.email).toBe("john@example.com");
		});
	});

	describe("ListPendingResponseDto", () => {
		it("should be defined", () => {
			const dto = new ListPendingResponseDto();
			expect(dto).toBeDefined();
		});

		it("should extend Array", () => {
			const dto = new ListPendingResponseDto();
			expect(dto).toBeInstanceOf(Array);
			expect(Array.isArray(dto)).toBe(true);
		});

		it("should have optional profiles property", () => {
			const dto = new ListPendingResponseDto();
			const profile = new PendingProfileDto();
			profile.id = "test123";
			profile.displayName = "Test Chef";

			dto.profiles = [profile];
			expect(dto.profiles).toEqual([profile]);
			expect(dto.profiles?.length).toBe(1);
		});

		it("should work with array methods", () => {
			const dto = new ListPendingResponseDto();
			const profile1 = new PendingProfileDto();
			profile1.id = "profile1";
			const profile2 = new PendingProfileDto();
			profile2.id = "profile2";

			dto.push(profile1, profile2);
			expect(dto.length).toBe(2);
			expect(dto[0]).toBe(profile1);
			expect(dto[1]).toBe(profile2);
		});
	});

	describe("VerifyProfileResponseDto", () => {
		it("should be defined", () => {
			const dto = new VerifyProfileResponseDto();
			expect(dto).toBeDefined();
		});

		it("should have optional ok property", () => {
			const dto = new VerifyProfileResponseDto();
			dto.ok = true;
			expect(dto.ok).toBe(true);

			dto.ok = false;
			expect(dto.ok).toBe(false);

			const emptyDto = new VerifyProfileResponseDto();
			expect(emptyDto.ok).toBeUndefined();
		});

		it("should have optional status property", () => {
			const dto = new VerifyProfileResponseDto();
			dto.status = "VERIFIED";
			expect(dto.status).toBe("VERIFIED");

			const emptyDto = new VerifyProfileResponseDto();
			expect(emptyDto.status).toBeUndefined();
		});

		it("should allow creation with all properties", () => {
			const dto = new VerifyProfileResponseDto();
			dto.ok = true;
			dto.status = "VERIFIED";

			expect(dto.ok).toBe(true);
			expect(dto.status).toBe("VERIFIED");
		});
	});

	describe("UnverifyProfileResponseDto", () => {
		it("should be defined", () => {
			const dto = new UnverifyProfileResponseDto();
			expect(dto).toBeDefined();
		});

		it("should have optional ok property", () => {
			const dto = new UnverifyProfileResponseDto();
			dto.ok = true;
			expect(dto.ok).toBe(true);

			dto.ok = false;
			expect(dto.ok).toBe(false);

			const emptyDto = new UnverifyProfileResponseDto();
			expect(emptyDto.ok).toBeUndefined();
		});

		it("should have optional status property", () => {
			const dto = new UnverifyProfileResponseDto();
			dto.status = "PUBLISHED";
			expect(dto.status).toBe("PUBLISHED");

			const emptyDto = new UnverifyProfileResponseDto();
			expect(emptyDto.status).toBeUndefined();
		});

		it("should allow creation with all properties", () => {
			const dto = new UnverifyProfileResponseDto();
			dto.ok = true;
			dto.status = "PUBLISHED";

			expect(dto.ok).toBe(true);
			expect(dto.status).toBe("PUBLISHED");
		});

		it("should handle different status values", () => {
			const dto = new UnverifyProfileResponseDto();

			dto.status = "PUBLISHED";
			expect(dto.status).toBe("PUBLISHED");

			dto.status = "DRAFT";
			expect(dto.status).toBe("DRAFT");

			dto.status = "PENDING";
			expect(dto.status).toBe("PENDING");
		});
	});
});
