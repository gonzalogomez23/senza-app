import { test, expect } from "@playwright/test";

test.describe("NavigationMenu Component Visual Tests", () => {
	test("NavigationMenu - Default", async ({ page }) => {
		await page.goto("/iframe.html?id=components-navigation-menu--default");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("navigation-menu-default.png");
	});

	test("NavigationMenu - WithDropdowns", async ({ page }) => {
		await page.goto("/iframe.html?id=components-navigation-menu--with-dropdowns");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("navigation-menu-with-dropdowns.png");
	});
});
