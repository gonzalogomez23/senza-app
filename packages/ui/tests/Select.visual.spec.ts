import { test, expect } from "@playwright/test";

test.describe("Select Component Visual Tests", () => {
	test("Select - Default", async ({ page }) => {
		await page.goto("/iframe.html?id=components-select--default");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("select-default.png");
	});

	test("Select - WithGroups", async ({ page }) => {
		await page.goto("/iframe.html?id=components-select--with-groups");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("select-with-groups.png");
	});

	test("Select - Disabled", async ({ page }) => {
		await page.goto("/iframe.html?id=components-select--disabled");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("select-disabled.png");
	});
});
