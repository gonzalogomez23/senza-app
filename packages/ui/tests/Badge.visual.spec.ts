import { test, expect } from "@playwright/test";

test.describe("Badge Component Visual Tests", () => {
	test("Badge - Default", async ({ page }) => {
		await page.goto("/iframe.html?id=components-badge--default");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("badge-default.png");
	});

	test("Badge - Variants", async ({ page }) => {
		await page.goto("/iframe.html?id=components-badge--variants");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("badge-variants.png");
	});

	test("Badge - WithIcons", async ({ page }) => {
		await page.goto("/iframe.html?id=components-badge--with-icons");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("badge-with-icons.png");
	});
});
