import { test, expect } from "@playwright/test";

test.describe("Checkbox Component Visual Tests", () => {
	test("Checkbox - Default", async ({ page }) => {
		await page.goto("/iframe.html?id=components-checkbox--default");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("checkbox-default.png");
	});

	test("Checkbox - States", async ({ page }) => {
		await page.goto("/iframe.html?id=components-checkbox--states");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("checkbox-states.png");
	});

	test("Checkbox - WithError", async ({ page }) => {
		await page.goto("/iframe.html?id=components-checkbox--with-error");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("checkbox-with-error.png");
	});
});
