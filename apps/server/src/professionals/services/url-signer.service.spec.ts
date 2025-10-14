import { Test, type TestingModule } from "@nestjs/testing";
import { BadRequestException, NotFoundException } from "@nestjs/common";
import { UrlSignerService } from "./url-signer.service";

// Mock the Supabase client
const mockSupabaseClient = {
	storage: {
		from: jest.fn().mockReturnThis(),
		createSignedUrl: jest.fn(),
	},
};

jest.mock("@supabase/supabase-js", () => ({
	createClient: jest.fn(() => mockSupabaseClient),
}));

describe("UrlSignerService", () => {
	let service: UrlSignerService;

	beforeEach(async () => {
		jest.clearAllMocks();

		const module: TestingModule = await Test.createTestingModule({
			providers: [UrlSignerService],
		}).compile();

		service = module.get<UrlSignerService>(UrlSignerService);
	});

	afterEach(() => {
		jest.clearAllMocks();
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});

	describe("sign", () => {
		it("should return null when location is null", async () => {
			const result = await service.sign(null);
			expect(result).toBeNull();
		});

		it("should return null when location is undefined", async () => {
			const result = await service.sign(undefined);
			expect(result).toBeNull();
		});

		it("should return null when location is empty string", async () => {
			const result = await service.sign("");
			expect(result).toBeNull();
		});

		it("should return the original location when it doesn't start with 'storage://'", async () => {
			const url = "https://example.com/image.jpg";
			const result = await service.sign(url);
			expect(result).toBe(url);
		});

		it("should return the original location when it's a regular http URL", async () => {
			const url = "http://example.com/image.jpg";
			const result = await service.sign(url);
			expect(result).toBe(url);
		});

		it("should sign a storage URL successfully", async () => {
			const storageUrl = "storage://bucket-name/folder/file.jpg";
			const expectedSignedUrl = "https://signed-url.com/file.jpg?token=abc123";

			mockSupabaseClient.storage.createSignedUrl.mockResolvedValue({
				data: { signedUrl: expectedSignedUrl },
				error: null,
			});

			const result = await service.sign(storageUrl);

			expect(mockSupabaseClient.storage.from).toHaveBeenCalledWith("bucket-name");
			expect(mockSupabaseClient.storage.createSignedUrl).toHaveBeenCalledWith(
				"folder/file.jpg",
				3600,
			);
			expect(result).toBe(expectedSignedUrl);
		});

		it("should sign a storage URL with custom expiration", async () => {
			const storageUrl = "storage://bucket-name/file.jpg";
			const expectedSignedUrl = "https://signed-url.com/file.jpg?token=xyz789";
			const customExpiration = 7200;

			mockSupabaseClient.storage.createSignedUrl.mockResolvedValue({
				data: { signedUrl: expectedSignedUrl },
				error: null,
			});

			const result = await service.sign(storageUrl, customExpiration);

			expect(mockSupabaseClient.storage.from).toHaveBeenCalledWith("bucket-name");
			expect(mockSupabaseClient.storage.createSignedUrl).toHaveBeenCalledWith(
				"file.jpg",
				customExpiration,
			);
			expect(result).toBe(expectedSignedUrl);
		});

		it("should handle nested folder paths correctly", async () => {
			const storageUrl = "storage://my-bucket/folder1/folder2/subfolder/image.png";
			const expectedSignedUrl = "https://signed-url.com/nested-file.png?token=nested123";

			mockSupabaseClient.storage.createSignedUrl.mockResolvedValue({
				data: { signedUrl: expectedSignedUrl },
				error: null,
			});

			const result = await service.sign(storageUrl);

			expect(mockSupabaseClient.storage.from).toHaveBeenCalledWith("my-bucket");
			expect(mockSupabaseClient.storage.createSignedUrl).toHaveBeenCalledWith(
				"folder1/folder2/subfolder/image.png",
				3600,
			);
			expect(result).toBe(expectedSignedUrl);
		});

		it("should throw NotFoundException when storage object is not found", async () => {
			const storageUrl = "storage://bucket-name/nonexistent.jpg";

			mockSupabaseClient.storage.createSignedUrl.mockResolvedValue({
				data: null,
				error: { message: "Object not found" },
			});

			await expect(service.sign(storageUrl)).rejects.toThrow(NotFoundException);
			await expect(service.sign(storageUrl)).rejects.toThrow(
				"Storage object not found: nonexistent.jpg",
			);
		});

		it("should throw NotFoundException when error message contains '404'", async () => {
			const storageUrl = "storage://bucket-name/missing.jpg";

			mockSupabaseClient.storage.createSignedUrl.mockResolvedValue({
				data: null,
				error: { message: "404 - File not found" },
			});

			await expect(service.sign(storageUrl)).rejects.toThrow(NotFoundException);
			await expect(service.sign(storageUrl)).rejects.toThrow(
				"Storage object not found: missing.jpg",
			);
		});

		it("should throw BadRequestException for other storage errors", async () => {
			const storageUrl = "storage://bucket-name/file.jpg";

			mockSupabaseClient.storage.createSignedUrl.mockResolvedValue({
				data: null,
				error: { message: "Permission denied" },
			});

			await expect(service.sign(storageUrl)).rejects.toThrow(BadRequestException);
			await expect(service.sign(storageUrl)).rejects.toThrow(
				"Failed to sign URL: Permission denied",
			);
		});

		it("should throw BadRequestException with generic message when error has no message", async () => {
			const storageUrl = "storage://bucket-name/file.jpg";

			mockSupabaseClient.storage.createSignedUrl.mockResolvedValue({
				data: null,
				error: {},
			});

			await expect(service.sign(storageUrl)).rejects.toThrow(BadRequestException);
			await expect(service.sign(storageUrl)).rejects.toThrow(
				"Failed to sign URL: Unknown storage error",
			);
		});

		it("should handle bucket names with special characters", async () => {
			const storageUrl = "storage://bucket-with-dashes_and_underscores/file.jpg";
			const expectedSignedUrl = "https://signed-url.com/special-bucket-file.jpg";

			mockSupabaseClient.storage.createSignedUrl.mockResolvedValue({
				data: { signedUrl: expectedSignedUrl },
				error: null,
			});

			const result = await service.sign(storageUrl);

			expect(mockSupabaseClient.storage.from).toHaveBeenCalledWith(
				"bucket-with-dashes_and_underscores",
			);
			expect(mockSupabaseClient.storage.createSignedUrl).toHaveBeenCalledWith("file.jpg", 3600);
			expect(result).toBe(expectedSignedUrl);
		});

		it("should handle files without extensions", async () => {
			const storageUrl = "storage://bucket-name/folder/filename";
			const expectedSignedUrl = "https://signed-url.com/no-extension-file";

			mockSupabaseClient.storage.createSignedUrl.mockResolvedValue({
				data: { signedUrl: expectedSignedUrl },
				error: null,
			});

			const result = await service.sign(storageUrl);

			expect(mockSupabaseClient.storage.from).toHaveBeenCalledWith("bucket-name");
			expect(mockSupabaseClient.storage.createSignedUrl).toHaveBeenCalledWith(
				"folder/filename",
				3600,
			);
			expect(result).toBe(expectedSignedUrl);
		});
	});
});
