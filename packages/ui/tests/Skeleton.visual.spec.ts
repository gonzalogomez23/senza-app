import { test, expect } from "@playwright/test";

test.describe("Skeleton Component Visual Tests", () => {
	test("Skeleton - Default", async ({ page }) => {
		await page.goto("/iframe.html?id=components-skeleton--default");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("skeleton-default.png");
	});

	test("Skeleton - Shapes", async ({ page }) => {
		await page.goto("/iframe.html?id=components-skeleton--shapes");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("skeleton-shapes.png");
	});

	test("Skeleton - Sizes", async ({ page }) => {
		await page.goto("/iframe.html?id=components-skeleton--sizes");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("skeleton-sizes.png");
	});
});
