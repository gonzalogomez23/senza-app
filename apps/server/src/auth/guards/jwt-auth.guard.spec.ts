import { Test, type TestingModule } from "@nestjs/testing";
import { type ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { JwtAuthGuard } from "./jwt-auth.guard";
import { JwksService } from "../services/jwks.service";

describe("JwtAuthGuard", () => {
	let guard: JwtAuthGuard;
	let jwksService: jest.Mocked<JwksService>;

	const mockJwksService = {
		verify: jest.fn(),
	};

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			providers: [
				JwtAuthGuard,
				{
					provide: JwksService,
					useValue: mockJwksService,
				},
				{
					provide: Reflector,
					useValue: { getAllAndOverride: jest.fn().mockReturnValue(false) },
				},
			],
		}).compile();

		guard = module.get<JwtAuthGuard>(JwtAuthGuard);
		jwksService = module.get(JwksService);

		jest.clearAllMocks();
	});

	const createMockExecutionContext = (headers: Record<string, string> = {}): ExecutionContext => {
		const mockRequest = {
			headers,
			user: undefined,
		};

		return {
			switchToHttp: () => ({
				getRequest: () => mockRequest,
			}),
			getHandler: () => ({}) as any,
			getClass: () => class {} as any,
		} as unknown as ExecutionContext;
	};

	it("should be defined", () => {
		expect(guard).toBeDefined();
	});

	describe("canActivate", () => {
		it("should throw UnauthorizedException when authorization header is missing", async () => {
			const context = createMockExecutionContext({});

			await expect(guard.canActivate(context)).rejects.toThrow(UnauthorizedException);
			await expect(guard.canActivate(context)).rejects.toThrow("Missing bearer token");
		});

		it("should throw UnauthorizedException when authorization header is empty", async () => {
			const context = createMockExecutionContext({ authorization: "" });

			await expect(guard.canActivate(context)).rejects.toThrow(UnauthorizedException);
			await expect(guard.canActivate(context)).rejects.toThrow("Missing bearer token");
		});

		it("should throw UnauthorizedException when authorization header does not start with Bearer", async () => {
			const context = createMockExecutionContext({ authorization: "Basic token123" });

			await expect(guard.canActivate(context)).rejects.toThrow(UnauthorizedException);
			await expect(guard.canActivate(context)).rejects.toThrow("Missing bearer token");
		});

		it("should throw UnauthorizedException when token verification fails", async () => {
			const context = createMockExecutionContext({ authorization: "Bearer invalid-token" });

			jwksService.verify.mockRejectedValue(new Error("Token verification failed"));

			await expect(guard.canActivate(context)).rejects.toThrow(UnauthorizedException);
			await expect(guard.canActivate(context)).rejects.toThrow("Invalid token");

			expect(jwksService.verify).toHaveBeenCalledWith("invalid-token");
		});

		it("should return true and set user data when token is valid with full payload", async () => {
			const mockPayload = {
				sub: "user123",
				email: "test@example.com",
				user_metadata: {
					name: "Test User",
				},
			};

			const context = createMockExecutionContext({ authorization: "Bearer valid-token" });
			jwksService.verify.mockResolvedValue(mockPayload);

			const result = await guard.canActivate(context);

			expect(result).toBe(true);
			expect(jwksService.verify).toHaveBeenCalledWith("valid-token");

			const request = context.switchToHttp().getRequest();
			expect(request.user).toEqual({
				supabaseUid: "user123",
				email: "test@example.com",
				name: "Test User",
			});
		});

		it("should handle payload without email", async () => {
			const mockPayload = {
				sub: "user123",
				user_metadata: {
					name: "Test User",
				},
			};

			const context = createMockExecutionContext({ authorization: "Bearer token-no-email" });
			jwksService.verify.mockResolvedValue(mockPayload);

			const result = await guard.canActivate(context);

			expect(result).toBe(true);

			const request = context.switchToHttp().getRequest();
			expect(request.user).toEqual({
				supabaseUid: "user123",
				email: undefined,
				name: "Test User",
			});
		});

		it("should handle payload without user_metadata", async () => {
			const mockPayload = {
				sub: "user123",
				email: "test@example.com",
			};

			const context = createMockExecutionContext({ authorization: "Bearer token-no-metadata" });
			jwksService.verify.mockResolvedValue(mockPayload);

			const result = await guard.canActivate(context);

			expect(result).toBe(true);

			const request = context.switchToHttp().getRequest();
			expect(request.user).toEqual({
				supabaseUid: "user123",
				email: "test@example.com",
				name: undefined,
			});
		});

		it("should handle payload with empty user_metadata", async () => {
			const mockPayload = {
				sub: "user123",
				email: "test@example.com",
				user_metadata: {},
			};

			const context = createMockExecutionContext({ authorization: "Bearer token-empty-metadata" });
			jwksService.verify.mockResolvedValue(mockPayload);

			const result = await guard.canActivate(context);

			expect(result).toBe(true);

			const request = context.switchToHttp().getRequest();
			expect(request.user).toEqual({
				supabaseUid: "user123",
				email: "test@example.com",
				name: undefined,
			});
		});

		it("should handle payload with non-string email", async () => {
			const mockPayload = {
				sub: "user123",
				email: 123,
				user_metadata: {
					name: "Test User",
				},
			} as any;

			const context = createMockExecutionContext({ authorization: "Bearer token-invalid-email" });
			jwksService.verify.mockResolvedValue(mockPayload);

			const result = await guard.canActivate(context);

			expect(result).toBe(true);

			const request = context.switchToHttp().getRequest();
			expect(request.user).toEqual({
				supabaseUid: "user123",
				email: undefined,
				name: "Test User",
			});
		});

		it("should handle payload with non-string name in user_metadata", async () => {
			const mockPayload = {
				sub: "user123",
				email: "test@example.com",
				user_metadata: {
					name: 123,
				},
			} as any;

			const context = createMockExecutionContext({ authorization: "Bearer token-invalid-name" });
			jwksService.verify.mockResolvedValue(mockPayload);

			const result = await guard.canActivate(context);

			expect(result).toBe(true);

			const request = context.switchToHttp().getRequest();
			expect(request.user).toEqual({
				supabaseUid: "user123",
				email: "test@example.com",
				name: undefined,
			});
		});

		it("should convert non-string sub to string", async () => {
			const mockPayload = {
				sub: 123,
				email: "test@example.com",
				user_metadata: {
					name: "Test User",
				},
			} as any;

			const context = createMockExecutionContext({ authorization: "Bearer token-numeric-sub" });
			jwksService.verify.mockResolvedValue(mockPayload);

			const result = await guard.canActivate(context);

			expect(result).toBe(true);

			const request = context.switchToHttp().getRequest();
			expect(request.user).toEqual({
				supabaseUid: "123",
				email: "test@example.com",
				name: "Test User",
			});
		});

		it("should trim whitespace from extracted token", async () => {
			const mockPayload = {
				sub: "user123",
				email: "test@example.com",
			};

			const context = createMockExecutionContext({ authorization: "Bearer  token-with-spaces  " });
			jwksService.verify.mockResolvedValue(mockPayload);

			const result = await guard.canActivate(context);

			expect(result).toBe(true);
			expect(jwksService.verify).toHaveBeenCalledWith("token-with-spaces");
		});

		it("should handle minimal payload with only sub", async () => {
			const mockPayload = {
				sub: "user123",
			};

			const context = createMockExecutionContext({ authorization: "Bearer minimal-token" });
			jwksService.verify.mockResolvedValue(mockPayload);

			const result = await guard.canActivate(context);

			expect(result).toBe(true);

			const request = context.switchToHttp().getRequest();
			expect(request.user).toEqual({
				supabaseUid: "user123",
				email: undefined,
				name: undefined,
			});
		});
	});
});
