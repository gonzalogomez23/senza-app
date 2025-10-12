import { plainToInstance } from "class-transformer";
import { UpdateProfileDto } from "./profile.dto";
import { ReserveSlugDto } from "./slug.dto";
import { SetCuisinesDto } from "./cuisines.dto";
import { CreateMenuDto, UpdateMenuDto } from "./menu.dto";
import { UpsertAvailabilityDto, GetAvailabilityQuery } from "./availability.dto";
import {
	ProfessionalProfileResponseDto,
	UpdateProfileResponseDto,
	ReserveSlugResponseDto,
	PublishProfileResponseDto,
} from "./profile.response";
import { ListCuisinesResponseDto, SetCuisinesResponseDto } from "./cuisines.response";
import {
	ListMenusResponseDto,
	CreateMenuResponseDto,
	UpdateMenuResponseDto,
	DeleteMenuResponseDto,
} from "./menus.response";
import {
	GetAvailabilityResponseDto,
	UpsertAvailabilityResponseDto,
	DeleteAvailabilityResponseDto,
} from "./availability.response";

describe("Professionals DTOs", () => {
	describe("UpdateProfileDto", () => {
		it("should create instance with valid data", () => {
			const data = {
				displayName: "Chef Test",
				bio: "Experienced chef with 10 years experience",
				photoUrl: "http://example.com/photo.jpg",
				introVideoUrl: "http://example.com/video.mp4",
			};

			const dto = plainToInstance(UpdateProfileDto, data);

			expect(dto.displayName).toBe("Chef Test");
			expect(dto.bio).toBe("Experienced chef with 10 years experience");
			expect(dto.photoUrl).toBe("http://example.com/photo.jpg");
			expect(dto.introVideoUrl).toBe("http://example.com/video.mp4");
		});

		it("should handle optional fields", () => {
			const data = {
				displayName: "Chef Test",
			};

			const dto = plainToInstance(UpdateProfileDto, data);

			expect(dto.displayName).toBe("Chef Test");
			expect(dto.bio).toBeUndefined();
			expect(dto.photoUrl).toBeUndefined();
			expect(dto.introVideoUrl).toBeUndefined();
		});
	});

	describe("ReserveSlugDto", () => {
		it("should create instance with slug", () => {
			const data = { slug: "chef-awesome" };

			const dto = plainToInstance(ReserveSlugDto, data);

			expect(dto.slug).toBe("chef-awesome");
		});

		it("should handle kebab-case slugs", () => {
			const slugs = ["chef-test", "master-chef", "italian-specialist"];

			slugs.forEach((slug) => {
				const data = { slug };
				const dto = plainToInstance(ReserveSlugDto, data);
				expect(dto.slug).toBe(slug);
			});
		});
	});

	describe("SetCuisinesDto", () => {
		it("should create instance with cuisine slugs array", () => {
			const data = {
				cuisineSlugs: ["italian", "french", "mediterranean"],
			};

			const dto = plainToInstance(SetCuisinesDto, data);

			expect(dto.cuisineSlugs).toEqual(["italian", "french", "mediterranean"]);
			expect(dto.cuisineSlugs).toHaveLength(3);
		});

		it("should handle empty array", () => {
			const data = { cuisineSlugs: [] };

			const dto = plainToInstance(SetCuisinesDto, data);

			expect(dto.cuisineSlugs).toEqual([]);
			expect(dto.cuisineSlugs).toHaveLength(0);
		});
	});

	describe("CreateMenuDto", () => {
		it("should create instance with all required fields", () => {
			const data = {
				title: "Pasta Carbonara",
				description: "Traditional Italian pasta dish",
				priceCents: 2500,
				imageUrl: "http://example.com/carbonara.jpg",
			};

			const dto = plainToInstance(CreateMenuDto, data);

			expect(dto.title).toBe("Pasta Carbonara");
			expect(dto.description).toBe("Traditional Italian pasta dish");
			expect(dto.priceCents).toBe(2500);
			expect(dto.imageUrl).toBe("http://example.com/carbonara.jpg");
		});

		it("should handle null imageUrl", () => {
			const data = {
				title: "Pasta Carbonara",
				description: "Traditional Italian pasta dish",
				priceCents: 2500,
				imageUrl: null,
			};

			const dto = plainToInstance(CreateMenuDto, data);

			expect(dto.imageUrl).toBeNull();
		});

		it("should handle different price ranges", () => {
			const prices = [1000, 2500, 5000, 10000];

			prices.forEach((price) => {
				const data = {
					title: "Test Menu",
					description: "Test Description",
					priceCents: price,
					imageUrl: null,
				};
				const dto = plainToInstance(CreateMenuDto, data);
				expect(dto.priceCents).toBe(price);
			});
		});
	});

	describe("UpdateMenuDto", () => {
		it("should create instance with partial data", () => {
			const data = {
				title: "Updated Pasta Carbonara",
				priceCents: 2800,
			};

			const dto = plainToInstance(UpdateMenuDto, data);

			expect(dto.title).toBe("Updated Pasta Carbonara");
			expect(dto.priceCents).toBe(2800);
			expect(dto.description).toBeUndefined();
			expect(dto.imageUrl).toBeUndefined();
		});

		it("should handle all fields", () => {
			const data = {
				title: "Updated Menu",
				description: "Updated description",
				priceCents: 3500,
				imageUrl: "http://example.com/updated.jpg",
				isActive: false,
			};

			const dto = plainToInstance(UpdateMenuDto, data);

			expect(dto.title).toBe("Updated Menu");
			expect(dto.description).toBe("Updated description");
			expect(dto.priceCents).toBe(3500);
			expect(dto.imageUrl).toBe("http://example.com/updated.jpg");
			expect(dto.isActive).toBe(false);
		});
	});

	describe("UpsertAvailabilityDto", () => {
		it("should create instance with all fields", () => {
			const data = {
				date: "2023-10-15",
				isAvailable: true,
				notes: "Available all day",
			};

			const dto = plainToInstance(UpsertAvailabilityDto, data);

			expect(dto.date).toBe("2023-10-15");
			expect(dto.isAvailable).toBe(true);
			expect(dto.notes).toBe("Available all day");
		});

		it("should handle unavailable dates", () => {
			const data = {
				date: "2023-10-16",
				isAvailable: false,
				notes: "Booked for private event",
			};

			const dto = plainToInstance(UpsertAvailabilityDto, data);

			expect(dto.date).toBe("2023-10-16");
			expect(dto.isAvailable).toBe(false);
			expect(dto.notes).toBe("Booked for private event");
		});

		it("should handle null notes", () => {
			const data = {
				date: "2023-10-17",
				isAvailable: true,
				notes: null,
			};

			const dto = plainToInstance(UpsertAvailabilityDto, data);

			expect(dto.notes).toBeNull();
		});
	});

	describe("GetAvailabilityQuery", () => {
		it("should create instance with date range", () => {
			const data = {
				from: "2023-10-01",
				to: "2023-10-31",
			};

			const dto = plainToInstance(GetAvailabilityQuery, data);

			expect(dto.from).toBe("2023-10-01");
			expect(dto.to).toBe("2023-10-31");
		});
	});

	describe("Response DTOs", () => {
		describe("ProfessionalProfileResponseDto", () => {
			it("should create response with profile data", () => {
				const data = {
					id: "profile123",
					status: "PUBLISHED",
					publicSlug: "chef-awesome",
					name: "Chef Test",
					bio: "Experienced chef",
					photoUrl: "http://example.com/photo.jpg",
				};

				const dto = plainToInstance(ProfessionalProfileResponseDto, data);

				expect(dto.id).toBe("profile123");
				expect(dto.status).toBe("PUBLISHED");
				expect(dto.publicSlug).toBe("chef-awesome");
			});
		});

		describe("UpdateProfileResponseDto", () => {
			it("should create profile response", () => {
				const data = {
					id: "profile123",
					userId: "user123",
					status: "DRAFT",
					createdAt: new Date(),
					updatedAt: new Date(),
				};

				const dto = plainToInstance(UpdateProfileResponseDto, data);

				expect(dto.id).toBe("profile123");
				expect(dto.status).toBe("DRAFT");
			});
		});

		describe("ReserveSlugResponseDto", () => {
			it("should create response with slug", () => {
				const data = {
					id: "profile123",
					userId: "user123",
					status: "DRAFT",
					publicSlug: "chef-awesome",
					createdAt: new Date(),
					updatedAt: new Date(),
				};

				const dto = plainToInstance(ReserveSlugResponseDto, data);

				expect(dto.id).toBe("profile123");
				expect(dto.publicSlug).toBe("chef-awesome");
			});
		});

		describe("PublishProfileResponseDto", () => {
			it("should create publish response", () => {
				const data = { ok: true, status: "PUBLISHED" };

				const dto = plainToInstance(PublishProfileResponseDto, data);

				expect(dto.ok).toBe(true);
				expect(dto.status).toBe("PUBLISHED");
			});
		});

		describe("ListCuisinesResponseDto", () => {
			it("should create response with cuisines array", () => {
				const data = [
					{ id: "cuisine1", slug: "italian", label: "Italian" },
					{ id: "cuisine2", slug: "french", label: "French" },
				];

				const dto = plainToInstance(ListCuisinesResponseDto, data);

				expect(dto).toHaveLength(2);
				expect((dto as any)[0].slug).toBe("italian");
			});
		});

		describe("SetCuisinesResponseDto", () => {
			it("should create professional profile response", () => {
				const data = {
					id: "profile123",
					userId: "user123",
					status: "DRAFT",
					cuisines: [],
					menus: [],
					availability: [],
					createdAt: new Date(),
					updatedAt: new Date(),
				};

				const dto = plainToInstance(SetCuisinesResponseDto, data);

				expect(dto.id).toBe("profile123");
				expect(dto.status).toBe("DRAFT");
			});
		});

		describe("ListMenusResponseDto", () => {
			it("should create response with menus array", () => {
				const data = [
					{
						id: "menu1",
						professionalProfileId: "profile123",
						title: "Pasta Carbonara",
						description: "Traditional dish",
						priceCents: 2500,
						imageUrl: null,
						isActive: true,
						createdAt: new Date(),
						updatedAt: new Date(),
					},
				];

				const dto = plainToInstance(ListMenusResponseDto, data);

				expect(dto).toHaveLength(1);
				expect((dto as any)[0].title).toBe("Pasta Carbonara");
			});
		});

		describe("CreateMenuResponseDto", () => {
			it("should create response with created menu", () => {
				const data = {
					id: "menu1",
					professionalProfileId: "profile123",
					title: "New Menu",
					description: "New Description",
					priceCents: 3000,
					imageUrl: null,
					isActive: true,
					createdAt: new Date(),
					updatedAt: new Date(),
				};

				const dto = plainToInstance(CreateMenuResponseDto, data);

				expect(dto.id).toBe("menu1");
				expect(dto.title).toBe("New Menu");
			});
		});

		describe("UpdateMenuResponseDto", () => {
			it("should create menu response", () => {
				const data = {
					id: "menu1",
					professionalProfileId: "profile123",
					title: "Updated Menu",
					description: "Updated Description",
					priceCents: 3500,
					imageUrl: null,
					isActive: true,
					createdAt: new Date(),
					updatedAt: new Date(),
				};

				const dto = plainToInstance(UpdateMenuResponseDto, data);

				expect(dto.id).toBe("menu1");
				expect(dto.title).toBe("Updated Menu");
			});
		});

		describe("DeleteMenuResponseDto", () => {
			it("should create success response", () => {
				const data = { ok: true };

				const dto = plainToInstance(DeleteMenuResponseDto, data);

				expect(dto.ok).toBe(true);
			});
		});

		describe("GetAvailabilityResponseDto", () => {
			it("should create response with availability array", () => {
				const data = [
					{
						id: "avail1",
						professionalProfileId: "profile123",
						date: "2023-10-01",
						isAvailable: true,
						notes: null,
					},
				];

				const dto = plainToInstance(GetAvailabilityResponseDto, data);

				expect(dto).toHaveLength(1);
				expect((dto as any)[0].isAvailable).toBe(true);
			});
		});

		describe("UpsertAvailabilityResponseDto", () => {
			it("should create response with availability data", () => {
				const data = {
					id: "avail1",
					professionalProfileId: "profile123",
					date: "2023-10-01",
					isAvailable: true,
					notes: "Available all day",
				};

				const dto = plainToInstance(UpsertAvailabilityResponseDto, data);

				expect(dto.id).toBe("avail1");
				expect(dto.isAvailable).toBe(true);
			});
		});

		describe("DeleteAvailabilityResponseDto", () => {
			it("should create success response", () => {
				const data = { ok: true };

				const dto = plainToInstance(DeleteAvailabilityResponseDto, data);

				expect(dto.ok).toBe(true);
			});
		});
	});
});
