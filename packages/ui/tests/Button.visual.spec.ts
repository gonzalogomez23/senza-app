import { test, expect } from "@playwright/test";

test.describe("Button Component Visual Tests", () => {
	test("Button - Default", async ({ page }) => {
		await page.goto("/iframe.html?id=components-button--default");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("button-default.png");
	});

	test("Button - Variants", async ({ page }) => {
		await page.goto("/iframe.html?id=components-button--variants");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("button-variants.png");
	});

	test("Button - Sizes", async ({ page }) => {
		await page.goto("/iframe.html?id=components-button--sizes");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("button-sizes.png");
	});

	test("Button - Icon Buttons", async ({ page }) => {
		await page.goto("/iframe.html?id=components-button--icon-buttons");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("button-icon-buttons.png");
	});

	test("Button - With Icon", async ({ page }) => {
		await page.goto("/iframe.html?id=components-button--with-icon");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("button-with-icon.png");
	});
});
