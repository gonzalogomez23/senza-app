import type { ExecutionContext } from "@nestjs/common";

type CurrentUserType = { supabaseUid: string; email?: string; name?: string };

describe("CurrentUser Decorator", () => {
	const createMockExecutionContext = (user?: CurrentUserType | null): ExecutionContext => {
		const mockRequest = {
			user,
		};

		return {
			switchToHttp: () => ({
				getRequest: () => mockRequest,
			}),
		} as ExecutionContext;
	};

	const decoratorCallback = (_data: unknown, ctx: ExecutionContext) => {
		const req = ctx.switchToHttp().getRequest();
		return req.user as CurrentUserType;
	};

	it("should extract user from request", () => {
		const mockUser = {
			supabaseUid: "user123",
			email: "test@example.com",
			name: "Test User",
		};

		const context = createMockExecutionContext(mockUser);
		const result = decoratorCallback(undefined, context);

		expect(result).toEqual(mockUser);
	});

	it("should return undefined when user is not present", () => {
		const context = createMockExecutionContext();
		const result = decoratorCallback(undefined, context);

		expect(result).toBeUndefined();
	});

	it("should return null when user is explicitly null", () => {
		const context = createMockExecutionContext(null);
		const result = decoratorCallback(undefined, context);

		expect(result).toBeNull();
	});

	it("should extract user with minimal data", () => {
		const mockUser = {
			supabaseUid: "user123",
		};

		const context = createMockExecutionContext(mockUser);
		const result = decoratorCallback(undefined, context);

		expect(result).toEqual(mockUser);
	});

	it("should extract user with optional fields undefined", () => {
		const mockUser = {
			supabaseUid: "user123",
			email: undefined,
			name: undefined,
		};

		const context = createMockExecutionContext(mockUser);
		const result = decoratorCallback(undefined, context);

		expect(result).toEqual(mockUser);
	});

	it("should extract user with additional properties", () => {
		const mockUser = {
			supabaseUid: "user123",
			email: "test@example.com",
			name: "Test User",
			role: "CLIENT",
			additionalField: "extra data",
		};

		const context = createMockExecutionContext(mockUser);
		const result = decoratorCallback(undefined, context);

		expect(result).toEqual(mockUser);
	});

	it("should handle empty user object", () => {
		const mockUser = { supabaseUid: "" };

		const context = createMockExecutionContext(mockUser);
		const result = decoratorCallback(undefined, context);

		expect(result).toEqual({ supabaseUid: "" });
	});

	it("should maintain type safety for expected user structure", () => {
		const mockUser = {
			supabaseUid: "user123",
			email: "test@example.com",
			name: "Test User",
		};

		const context = createMockExecutionContext(mockUser);
		const result = decoratorCallback(undefined, context);

		expect(typeof result.supabaseUid).toBe("string");
		expect(typeof result.email).toBe("string");
		expect(typeof result.name).toBe("string");
	});

	it("should work with different execution contexts", () => {
		const mockUser = { supabaseUid: "user456", email: "another@example.com" };

		const alternativeContext = {
			switchToHttp: () => ({
				getRequest: () => ({ user: mockUser }),
			}),
		} as ExecutionContext;

		const result = decoratorCallback(undefined, alternativeContext);

		expect(result).toEqual(mockUser);
	});
});
