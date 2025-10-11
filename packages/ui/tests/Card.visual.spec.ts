import { test, expect } from "@playwright/test";

test.describe("Card Component Visual Tests", () => {
	test("Card - Default", async ({ page }) => {
		await page.goto("/iframe.html?id=components-card--default");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("card-default.png");
	});

	test("Card - WithFooter", async ({ page }) => {
		await page.goto("/iframe.html?id=components-card--with-footer");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("card-with-footer.png");
	});

	test("Card - WithActions", async ({ page }) => {
		await page.goto("/iframe.html?id=components-card--with-actions");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("card-with-actions.png");
	});

	test("Card - ContentOnly", async ({ page }) => {
		await page.goto("/iframe.html?id=components-card--content-only");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("card-content-only.png");
	});
});
