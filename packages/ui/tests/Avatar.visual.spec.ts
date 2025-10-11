import { test, expect } from "@playwright/test";

test.describe("Avatar Component Visual Tests", () => {
	test("Avatar - Default", async ({ page }) => {
		await page.goto("/iframe.html?id=components-avatar--default");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("avatar-default.png");
	});

	test("Avatar - WithFallback", async ({ page }) => {
		await page.goto("/iframe.html?id=components-avatar--with-fallback");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("avatar-with-fallback.png");
	});

	test("Avatar - FallbackOnly", async ({ page }) => {
		await page.goto("/iframe.html?id=components-avatar--fallback-only");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("avatar-fallback-only.png");
	});
});
