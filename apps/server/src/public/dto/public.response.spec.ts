import { ApiProperty } from "@nestjs/swagger";
import { CuisineDto, MenuDto, PublicProfileResponseDto } from "./public.response";

describe("Public Response DTOs", () => {
	describe("CuisineDto", () => {
		it("should be defined", () => {
			const dto = new CuisineDto();
			expect(dto).toBeDefined();
		});

		it("should have optional slug property", () => {
			const dto = new CuisineDto();
			dto.slug = "italian";
			expect(dto.slug).toBe("italian");

			const emptyDto = new CuisineDto();
			expect(emptyDto.slug).toBeUndefined();
		});

		it("should have optional label property", () => {
			const dto = new CuisineDto();
			dto.label = "Italian";
			expect(dto.label).toBe("Italian");

			const emptyDto = new CuisineDto();
			expect(emptyDto.label).toBeUndefined();
		});

		it("should allow creation with all properties", () => {
			const dto = new CuisineDto();
			dto.slug = "french";
			dto.label = "French";

			expect(dto.slug).toBe("french");
			expect(dto.label).toBe("French");
		});

		it("should handle different cuisine types", () => {
			const dto = new CuisineDto();

			dto.slug = "japanese";
			dto.label = "Japanese";
			expect(dto.slug).toBe("japanese");
			expect(dto.label).toBe("Japanese");

			dto.slug = "mexican";
			dto.label = "Mexican";
			expect(dto.slug).toBe("mexican");
			expect(dto.label).toBe("Mexican");
		});

		it("should handle empty strings", () => {
			const dto = new CuisineDto();
			dto.slug = "";
			dto.label = "";

			expect(dto.slug).toBe("");
			expect(dto.label).toBe("");
		});
	});

	describe("MenuDto", () => {
		it("should be defined", () => {
			const dto = new MenuDto();
			expect(dto).toBeDefined();
		});

		it("should have optional title property", () => {
			const dto = new MenuDto();
			dto.title = "Pasta Special";
			expect(dto.title).toBe("Pasta Special");

			const emptyDto = new MenuDto();
			expect(emptyDto.title).toBeUndefined();
		});

		it("should have optional description property", () => {
			const dto = new MenuDto();
			dto.description = "Fresh homemade pasta with seasonal ingredients";
			expect(dto.description).toBe("Fresh homemade pasta with seasonal ingredients");

			const emptyDto = new MenuDto();
			expect(emptyDto.description).toBeUndefined();
		});

		it("should have optional priceCents property", () => {
			const dto = new MenuDto();
			dto.priceCents = 2500;
			expect(dto.priceCents).toBe(2500);

			const emptyDto = new MenuDto();
			expect(emptyDto.priceCents).toBeUndefined();
		});

		it("should have optional imageUrl property", () => {
			const dto = new MenuDto();
			dto.imageUrl = "https://example.com/pasta.jpg";
			expect(dto.imageUrl).toBe("https://example.com/pasta.jpg");

			dto.imageUrl = null;
			expect(dto.imageUrl).toBeNull();

			const emptyDto = new MenuDto();
			expect(emptyDto.imageUrl).toBeUndefined();
		});

		it("should allow creation with all properties", () => {
			const dto = new MenuDto();
			dto.title = "Pizza Margherita";
			dto.description = "Classic Italian pizza";
			dto.priceCents = 1800;
			dto.imageUrl = "https://example.com/pizza.jpg";

			expect(dto.title).toBe("Pizza Margherita");
			expect(dto.description).toBe("Classic Italian pizza");
			expect(dto.priceCents).toBe(1800);
			expect(dto.imageUrl).toBe("https://example.com/pizza.jpg");
		});

		it("should handle different price values", () => {
			const dto = new MenuDto();

			dto.priceCents = 0;
			expect(dto.priceCents).toBe(0);

			dto.priceCents = 10000;
			expect(dto.priceCents).toBe(10000);

			dto.priceCents = 99;
			expect(dto.priceCents).toBe(99);
		});

		it("should handle menu without image", () => {
			const dto = new MenuDto();
			dto.title = "Special Menu";
			dto.description = "A unique offering";
			dto.priceCents = 3000;
			dto.imageUrl = null;

			expect(dto.title).toBe("Special Menu");
			expect(dto.description).toBe("A unique offering");
			expect(dto.priceCents).toBe(3000);
			expect(dto.imageUrl).toBeNull();
		});
	});

	describe("PublicProfileResponseDto", () => {
		it("should be defined", () => {
			const dto = new PublicProfileResponseDto();
			expect(dto).toBeDefined();
		});

		it("should have optional slug property", () => {
			const dto = new PublicProfileResponseDto();
			dto.slug = "chef-mario-rossi";
			expect(dto.slug).toBe("chef-mario-rossi");

			const emptyDto = new PublicProfileResponseDto();
			expect(emptyDto.slug).toBeUndefined();
		});

		it("should have optional displayName property", () => {
			const dto = new PublicProfileResponseDto();
			dto.displayName = "Chef Mario Rossi";
			expect(dto.displayName).toBe("Chef Mario Rossi");

			const emptyDto = new PublicProfileResponseDto();
			expect(emptyDto.displayName).toBeUndefined();
		});

		it("should have optional bio property", () => {
			const dto = new PublicProfileResponseDto();
			dto.bio = "Experienced Italian chef with 15 years in fine dining";
			expect(dto.bio).toBe("Experienced Italian chef with 15 years in fine dining");

			const emptyDto = new PublicProfileResponseDto();
			expect(emptyDto.bio).toBeUndefined();
		});

		it("should have optional photoUrl property", () => {
			const dto = new PublicProfileResponseDto();
			dto.photoUrl = "https://example.com/chef-photo.jpg";
			expect(dto.photoUrl).toBe("https://example.com/chef-photo.jpg");

			dto.photoUrl = null;
			expect(dto.photoUrl).toBeNull();
		});

		it("should have optional introVideoUrl property", () => {
			const dto = new PublicProfileResponseDto();
			dto.introVideoUrl = "https://example.com/intro-video.mp4";
			expect(dto.introVideoUrl).toBe("https://example.com/intro-video.mp4");

			dto.introVideoUrl = null;
			expect(dto.introVideoUrl).toBeNull();
		});

		it("should have optional videoThumbUrl property", () => {
			const dto = new PublicProfileResponseDto();
			dto.videoThumbUrl = "https://example.com/video-thumb.jpg";
			expect(dto.videoThumbUrl).toBe("https://example.com/video-thumb.jpg");

			dto.videoThumbUrl = null;
			expect(dto.videoThumbUrl).toBeNull();
		});

		it("should have optional cuisines property", () => {
			const dto = new PublicProfileResponseDto();
			const cuisine1 = new CuisineDto();
			cuisine1.slug = "italian";
			cuisine1.label = "Italian";
			const cuisine2 = new CuisineDto();
			cuisine2.slug = "french";
			cuisine2.label = "French";

			dto.cuisines = [cuisine1, cuisine2];
			expect(dto.cuisines).toEqual([cuisine1, cuisine2]);
			expect(dto.cuisines?.length).toBe(2);
		});

		it("should have optional menus property", () => {
			const dto = new PublicProfileResponseDto();
			const menu1 = new MenuDto();
			menu1.title = "Pasta Special";
			menu1.priceCents = 2500;
			const menu2 = new MenuDto();
			menu2.title = "Pizza Margherita";
			menu2.priceCents = 1800;

			dto.menus = [menu1, menu2];
			expect(dto.menus).toEqual([menu1, menu2]);
			expect(dto.menus?.length).toBe(2);
		});

		it("should have optional availability property", () => {
			const dto = new PublicProfileResponseDto();
			dto.availability = ["2024-01-15", "2024-01-16", "2024-01-20"];
			expect(dto.availability).toEqual(["2024-01-15", "2024-01-16", "2024-01-20"]);
			expect(dto.availability?.length).toBe(3);
		});

		it("should have optional status property", () => {
			const dto = new PublicProfileResponseDto();
			dto.status = "VERIFIED";
			expect(dto.status).toBe("VERIFIED");

			const emptyDto = new PublicProfileResponseDto();
			expect(emptyDto.status).toBeUndefined();
		});

		it("should allow creation with all properties", () => {
			const dto = new PublicProfileResponseDto();
			const cuisine = new CuisineDto();
			cuisine.slug = "italian";
			cuisine.label = "Italian";
			const menu = new MenuDto();
			menu.title = "Pasta Special";
			menu.priceCents = 2500;

			dto.slug = "chef-mario";
			dto.displayName = "Chef Mario";
			dto.bio = "Expert chef";
			dto.photoUrl = "https://example.com/photo.jpg";
			dto.introVideoUrl = "https://example.com/video.mp4";
			dto.videoThumbUrl = "https://example.com/thumb.jpg";
			dto.cuisines = [cuisine];
			dto.menus = [menu];
			dto.availability = ["2024-01-15"];
			dto.status = "VERIFIED";

			expect(dto.slug).toBe("chef-mario");
			expect(dto.displayName).toBe("Chef Mario");
			expect(dto.bio).toBe("Expert chef");
			expect(dto.photoUrl).toBe("https://example.com/photo.jpg");
			expect(dto.introVideoUrl).toBe("https://example.com/video.mp4");
			expect(dto.videoThumbUrl).toBe("https://example.com/thumb.jpg");
			expect(dto.cuisines).toEqual([cuisine]);
			expect(dto.menus).toEqual([menu]);
			expect(dto.availability).toEqual(["2024-01-15"]);
			expect(dto.status).toBe("VERIFIED");
		});

		it("should handle profile with minimal data", () => {
			const dto = new PublicProfileResponseDto();
			dto.slug = "minimal-chef";
			dto.displayName = "Chef";
			dto.bio = "";
			dto.photoUrl = null;
			dto.introVideoUrl = null;
			dto.videoThumbUrl = null;
			dto.cuisines = [];
			dto.menus = [];
			dto.availability = [];
			dto.status = "VERIFIED";

			expect(dto.slug).toBe("minimal-chef");
			expect(dto.displayName).toBe("Chef");
			expect(dto.bio).toBe("");
			expect(dto.photoUrl).toBeNull();
			expect(dto.introVideoUrl).toBeNull();
			expect(dto.videoThumbUrl).toBeNull();
			expect(dto.cuisines).toEqual([]);
			expect(dto.menus).toEqual([]);
			expect(dto.availability).toEqual([]);
			expect(dto.status).toBe("VERIFIED");
		});

		it("should handle multiple cuisines and menus", () => {
			const dto = new PublicProfileResponseDto();

			const cuisines = [
				{ slug: "italian", label: "Italian" },
				{ slug: "french", label: "French" },
				{ slug: "japanese", label: "Japanese" },
			].map((c) => {
				const cuisine = new CuisineDto();
				cuisine.slug = c.slug;
				cuisine.label = c.label;
				return cuisine;
			});

			const menus = [
				{ title: "Italian Special", priceCents: 3000 },
				{ title: "French Delicacy", priceCents: 4500 },
				{ title: "Japanese Fusion", priceCents: 3500 },
			].map((m) => {
				const menu = new MenuDto();
				menu.title = m.title;
				menu.priceCents = m.priceCents;
				return menu;
			});

			dto.cuisines = cuisines;
			dto.menus = menus;

			expect(dto.cuisines?.length).toBe(3);
			expect(dto.menus?.length).toBe(3);
			expect(dto.cuisines?.[0].slug).toBe("italian");
			expect(dto.menus?.[0].title).toBe("Italian Special");
		});

		it("should handle different status values", () => {
			const dto = new PublicProfileResponseDto();

			dto.status = "VERIFIED";
			expect(dto.status).toBe("VERIFIED");

			dto.status = "PUBLISHED";
			expect(dto.status).toBe("PUBLISHED");

			dto.status = "DRAFT";
			expect(dto.status).toBe("DRAFT");
		});

		it("should handle empty arrays", () => {
			const dto = new PublicProfileResponseDto();
			dto.cuisines = [];
			dto.menus = [];
			dto.availability = [];

			expect(dto.cuisines).toEqual([]);
			expect(dto.menus).toEqual([]);
			expect(dto.availability).toEqual([]);
			expect(dto.cuisines?.length).toBe(0);
			expect(dto.menus?.length).toBe(0);
			expect(dto.availability?.length).toBe(0);
		});
	});
});
