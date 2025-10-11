import { test, expect } from "@playwright/test";

test.describe("Textarea Component Visual Tests", () => {
	test("Textarea - Default", async ({ page }) => {
		await page.goto("/iframe.html?id=components-textarea--default");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("textarea-default.png");
	});

	test("Textarea - Sizes", async ({ page }) => {
		await page.goto("/iframe.html?id=components-textarea--sizes");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("textarea-sizes.png");
	});

	test("Textarea - States", async ({ page }) => {
		await page.goto("/iframe.html?id=components-textarea--states");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("textarea-states.png");
	});

	test("Textarea - WithError", async ({ page }) => {
		await page.goto("/iframe.html?id=components-textarea--with-error");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("textarea-with-error.png");
	});
});
