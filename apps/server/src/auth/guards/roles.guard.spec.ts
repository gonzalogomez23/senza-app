import { Test, type TestingModule } from "@nestjs/testing";
import { type ExecutionContext, ForbiddenException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { RolesGuard } from "./roles.guard";
import { PrismaService } from "../../prisma/prisma.service";
import { ROLES_KEY } from "../decorators/roles.decorator";

describe("RolesGuard", () => {
	let guard: RolesGuard;
	let reflector: jest.Mocked<Reflector>;
	let prismaService: jest.Mocked<PrismaService>;

	const mockReflector = {
		getAllAndOverride: jest.fn(),
	};

	const mockPrismaService = {
		user: {
			findUnique: jest.fn(),
		},
	};

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			providers: [
				RolesGuard,
				{
					provide: Reflector,
					useValue: mockReflector,
				},
				{
					provide: PrismaService,
					useValue: mockPrismaService,
				},
			],
		}).compile();

		guard = module.get<RolesGuard>(RolesGuard);
		reflector = module.get(Reflector);
		prismaService = module.get(PrismaService);

		jest.clearAllMocks();
	});

	const createMockExecutionContext = (user?: any): ExecutionContext => {
		const mockRequest = {
			user,
		};

		return {
			switchToHttp: () => ({
				getRequest: () => mockRequest,
			}),
			getHandler: jest.fn(),
			getClass: jest.fn(),
		} as any;
	};

	it("should be defined", () => {
		expect(guard).toBeDefined();
	});

	describe("canActivate", () => {
		it("should return true when no roles are required", async () => {
			const context = createMockExecutionContext();
			reflector.getAllAndOverride.mockReturnValue(undefined);

			const result = await guard.canActivate(context);

			expect(result).toBe(true);
			expect(reflector.getAllAndOverride).toHaveBeenCalledWith(ROLES_KEY, [
				context.getHandler(),
				context.getClass(),
			]);
		});

		it("should return true when empty roles array is required", async () => {
			const context = createMockExecutionContext();
			reflector.getAllAndOverride.mockReturnValue([]);

			const result = await guard.canActivate(context);

			expect(result).toBe(true);
		});

		it("should throw ForbiddenException when user is not in context", async () => {
			const context = createMockExecutionContext();
			reflector.getAllAndOverride.mockReturnValue(["ADMIN"]);

			await expect(guard.canActivate(context)).rejects.toThrow(ForbiddenException);
			await expect(guard.canActivate(context)).rejects.toThrow("No user in context");
		});

		it("should throw ForbiddenException when user has no supabaseUid", async () => {
			const context = createMockExecutionContext({});
			reflector.getAllAndOverride.mockReturnValue(["ADMIN"]);

			await expect(guard.canActivate(context)).rejects.toThrow(ForbiddenException);
			await expect(guard.canActivate(context)).rejects.toThrow("No user in context");
		});

		it("should throw ForbiddenException when user is not found in database", async () => {
			const context = createMockExecutionContext({ supabaseUid: "user123" });
			reflector.getAllAndOverride.mockReturnValue(["ADMIN"]);
			mockPrismaService.user.findUnique.mockResolvedValue(null);

			await expect(guard.canActivate(context)).rejects.toThrow(ForbiddenException);
			await expect(guard.canActivate(context)).rejects.toThrow("User not found");

			expect(prismaService.user.findUnique).toHaveBeenCalledWith({
				where: { supabaseUid: "user123" },
			});
		});

		it("should throw ForbiddenException when user role is not in required roles", async () => {
			const context = createMockExecutionContext({ supabaseUid: "user123" });
			reflector.getAllAndOverride.mockReturnValue(["ADMIN"]);
			mockPrismaService.user.findUnique.mockResolvedValue({
				id: "user123",
				role: "CLIENT",
			} as any);

			await expect(guard.canActivate(context)).rejects.toThrow(ForbiddenException);
			await expect(guard.canActivate(context)).rejects.toThrow("Insufficient role");
		});

		it("should return true when user has required ADMIN role", async () => {
			const context = createMockExecutionContext({ supabaseUid: "admin123" });
			reflector.getAllAndOverride.mockReturnValue(["ADMIN"]);
			mockPrismaService.user.findUnique.mockResolvedValue({
				id: "admin123",
				role: "ADMIN",
			} as any);

			const result = await guard.canActivate(context);

			expect(result).toBe(true);
			expect(prismaService.user.findUnique).toHaveBeenCalledWith({
				where: { supabaseUid: "admin123" },
			});
		});

		it("should return true when user has required CLIENT role", async () => {
			const context = createMockExecutionContext({ supabaseUid: "client123" });
			reflector.getAllAndOverride.mockReturnValue(["CLIENT"]);
			mockPrismaService.user.findUnique.mockResolvedValue({
				id: "client123",
				role: "CLIENT",
			} as any);

			const result = await guard.canActivate(context);

			expect(result).toBe(true);
		});

		it("should return true when user has required PROFESSIONAL role", async () => {
			const context = createMockExecutionContext({ supabaseUid: "pro123" });
			reflector.getAllAndOverride.mockReturnValue(["PROFESSIONAL"]);
			mockPrismaService.user.findUnique.mockResolvedValue({
				id: "pro123",
				role: "PROFESSIONAL",
			} as any);

			const result = await guard.canActivate(context);

			expect(result).toBe(true);
		});

		it("should return true when user role matches one of multiple required roles", async () => {
			const context = createMockExecutionContext({ supabaseUid: "user123" });
			reflector.getAllAndOverride.mockReturnValue(["ADMIN", "PROFESSIONAL"]);
			mockPrismaService.user.findUnique.mockResolvedValue({
				id: "user123",
				role: "PROFESSIONAL",
			} as any);

			const result = await guard.canActivate(context);

			expect(result).toBe(true);
		});

		it("should throw ForbiddenException when user role does not match any of multiple required roles", async () => {
			const context = createMockExecutionContext({ supabaseUid: "user123" });
			reflector.getAllAndOverride.mockReturnValue(["ADMIN", "PROFESSIONAL"]);
			mockPrismaService.user.findUnique.mockResolvedValue({
				id: "user123",
				role: "CLIENT",
			} as any);

			await expect(guard.canActivate(context)).rejects.toThrow(ForbiddenException);
			await expect(guard.canActivate(context)).rejects.toThrow("Insufficient role");
		});

		it("should handle database errors gracefully", async () => {
			const context = createMockExecutionContext({ supabaseUid: "user123" });
			reflector.getAllAndOverride.mockReturnValue(["ADMIN"]);
			mockPrismaService.user.findUnique.mockRejectedValue(new Error("Database connection error"));

			await expect(guard.canActivate(context)).rejects.toThrow("Database connection error");
		});

		it("should call reflector with correct parameters", async () => {
			const context = createMockExecutionContext({ supabaseUid: "user123" });
			const mockHandler = jest.fn();
			const mockClass = jest.fn();

			context.getHandler = () => mockHandler;
			context.getClass = () => mockClass;

			reflector.getAllAndOverride.mockReturnValue(["ADMIN"]);
			mockPrismaService.user.findUnique.mockResolvedValue({
				id: "user123",
				role: "ADMIN",
			} as any);

			await guard.canActivate(context);

			expect(reflector.getAllAndOverride).toHaveBeenCalledWith(ROLES_KEY, [mockHandler, mockClass]);
		});

		it("should handle user with additional properties", async () => {
			const context = createMockExecutionContext({
				supabaseUid: "user123",
				email: "test@example.com",
				name: "Test User",
			});
			reflector.getAllAndOverride.mockReturnValue(["CLIENT"]);
			mockPrismaService.user.findUnique.mockResolvedValue({
				id: "user123",
				role: "CLIENT",
				email: "test@example.com",
				name: "Test User",
				createdAt: new Date(),
			} as any);

			const result = await guard.canActivate(context);

			expect(result).toBe(true);
		});
	});
});
