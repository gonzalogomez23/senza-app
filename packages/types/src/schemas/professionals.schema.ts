import { z } from "zod";

export const SlugSchema = z
	.string()
	.min(3)
	.max(48)
	.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "kebab-case only");

export const UpdateProfileSchema = z.object({
	displayName: z.string().min(2).max(60).optional(),
	bio: z.string().max(1500).optional(),
	photoUrl: z.string().url().optional(),
	introVideoUrl: z.string().url().optional(),
	videoThumbUrl: z.string().url().optional(),
	minPriceCents: z.number().int().nonnegative().optional(),
	maxPriceCents: z.number().int().nonnegative().optional(),
});

export const CreateMenuSchema = z.object({
	title: z.string().min(3).max(80),
	description: z.string().min(10).max(1500),
	priceCents: z.number().int().nonnegative(),
	imageUrl: z.string().url().optional(),
});

export const UpdateMenuSchema = CreateMenuSchema.partial().extend({
	isActive: z.boolean().optional(),
});

export const UpsertAvailabilitySchema = z.object({
	date: z.string().date(), // 'YYYY-MM-DD'
	isAvailable: z.boolean(),
	notes: z.string().optional(),
});

export type UpdateProfile = z.infer<typeof UpdateProfileSchema>;
export type CreateMenu = z.infer<typeof CreateMenuSchema>;
export type UpdateMenu = z.infer<typeof UpdateMenuSchema>;
export type UpsertAvailability = z.infer<typeof UpsertAvailabilitySchema>;
