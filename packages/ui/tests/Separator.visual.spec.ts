import { test, expect } from "@playwright/test";

test.describe("Separator Component Visual Tests", () => {
	test("Separator - Default", async ({ page }) => {
		await page.goto("/iframe.html?id=components-separator--default");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("separator-default.png");
	});

	test("Separator - Vertical", async ({ page }) => {
		await page.goto("/iframe.html?id=components-separator--vertical");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("separator-vertical.png");
	});
});
