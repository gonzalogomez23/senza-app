import { Test, type TestingModule } from "@nestjs/testing";
import { ConfigService } from "@nestjs/config";
import { JwksService } from "./jwks.service";
import jwt from "jsonwebtoken";
import jwksClient from "jwks-rsa";

jest.mock("jsonwebtoken");
jest.mock("jwks-rsa");

const mockJwt = jwt as jest.Mocked<typeof jwt>;
const mockJwksClient = jwksClient as jest.MockedFunction<typeof jwksClient>;

describe("JwksService", () => {
	let service: JwksService;
	let _configService: jest.Mocked<ConfigService>;

	const mockConfigService = {
		get: jest.fn(),
	};

	const mockJwksClientInstance = {
		getSigningKey: jest.fn(),
	};

	beforeEach(async () => {
		jest.clearAllMocks();

		mockConfigService.get.mockImplementation((key: string) => {
			switch (key) {
				case "auth.jwksUrl":
					return "https://example.supabase.co/.well-known/jwks";
				case "auth.jwtSecret":
					return "test-secret";
				case "auth.issuer":
					return "https://example.supabase.co";
				case "auth.audience":
					return "authenticated";
				default:
					return undefined;
			}
		});

		mockJwksClient.mockReturnValue(mockJwksClientInstance as any);

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				JwksService,
				{
					provide: ConfigService,
					useValue: mockConfigService,
				},
			],
		}).compile();

		service = module.get<JwksService>(JwksService);
		_configService = module.get(ConfigService);
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});

	it("should initialize with correct configuration", () => {
		expect(mockConfigService.get).toHaveBeenCalledWith("auth.jwksUrl");
		expect(mockConfigService.get).toHaveBeenCalledWith("auth.jwtSecret");
		expect(mockConfigService.get).toHaveBeenCalledWith("auth.issuer");
		expect(mockConfigService.get).toHaveBeenCalledWith("auth.audience");

		expect(mockJwksClient).toHaveBeenCalledWith({
			jwksUri: "https://example.supabase.co/.well-known/jwks",
			cache: true,
			cacheMaxEntries: 5,
			cacheMaxAge: 10 * 60 * 1000,
			rateLimit: true,
			jwksRequestsPerMinute: 5,
		});
	});

	describe("verify", () => {
		it("should successfully verify a valid token", async () => {
			const mockPayload = {
				sub: "user123",
				email: "test@example.com",
				user_metadata: {
					name: "Test User",
				},
			};

			mockJwt.verify.mockImplementation((_token, _secret, _options, callback: any) => {
				callback(null, mockPayload);
			});

			const result = await service.verify("valid-token");

			expect(mockJwt.verify).toHaveBeenCalledWith(
				"valid-token",
				"test-secret",
				{
					algorithms: ["HS256"],
					issuer: "https://example.supabase.co",
					audience: "authenticated",
				},
				expect.any(Function),
			);
			expect(result).toEqual(mockPayload);
		});

		it("should reject when jwt.verify returns an error", async () => {
			const mockError = new Error("Invalid token");

			mockJwt.verify.mockImplementation((_token, _secret, _options, callback: any) => {
				callback(mockError, null);
			});

			await expect(service.verify("invalid-token")).rejects.toThrow("Invalid token");

			expect(mockJwt.verify).toHaveBeenCalledWith(
				"invalid-token",
				"test-secret",
				{
					algorithms: ["HS256"],
					issuer: "https://example.supabase.co",
					audience: "authenticated",
				},
				expect.any(Function),
			);
		});

		it("should reject when jwt.verify returns null decoded", async () => {
			mockJwt.verify.mockImplementation((_token, _secret, _options, callback: any) => {
				callback(null, null);
			});

			await expect(service.verify("invalid-token")).rejects.toBe(null);
		});

		it("should reject when jwt.verify returns undefined decoded", async () => {
			mockJwt.verify.mockImplementation((_token, _secret, _options, callback: any) => {
				callback(null, undefined);
			});

			await expect(service.verify("invalid-token")).rejects.toBe(null);
		});

		it("should handle token without optional fields", async () => {
			const mockPayload = {
				sub: "user123",
			};

			mockJwt.verify.mockImplementation((_token, _secret, _options, callback: any) => {
				callback(null, mockPayload);
			});

			const result = await service.verify("minimal-token");

			expect(result).toEqual(mockPayload);
		});

		it("should handle token with partial user_metadata", async () => {
			const mockPayload = {
				sub: "user123",
				email: "test@example.com",
				user_metadata: {},
			};

			mockJwt.verify.mockImplementation((_token, _secret, _options, callback: any) => {
				callback(null, mockPayload);
			});

			const result = await service.verify("partial-metadata-token");

			expect(result).toEqual(mockPayload);
		});

		it("should handle token with additional unknown fields", async () => {
			const mockPayload = {
				sub: "user123",
				email: "test@example.com",
				user_metadata: {
					name: "Test User",
				},
				aud: "authenticated",
				exp: 1234567890,
				iat: 1234567800,
			};

			mockJwt.verify.mockImplementation((_token, _secret, _options, callback: any) => {
				callback(null, mockPayload);
			});

			const result = await service.verify("extended-token");

			expect(result).toEqual(mockPayload);
		});
	});
});
