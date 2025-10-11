import { test, expect } from "@playwright/test";

test.describe("Input Component Visual Tests", () => {
	test("Input - Default", async ({ page }) => {
		await page.goto("/iframe.html?id=components-input--default");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("input-default.png");
	});

	test("Input - Types", async ({ page }) => {
		await page.goto("/iframe.html?id=components-input--types");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("input-types.png");
	});

	test("Input - States", async ({ page }) => {
		await page.goto("/iframe.html?id=components-input--states");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("input-states.png");
	});

	test("Input - WithError", async ({ page }) => {
		await page.goto("/iframe.html?id=components-input--with-error");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("input-with-error.png");
	});

	test("Input - FileInput", async ({ page }) => {
		await page.goto("/iframe.html?id=components-input--file-input");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("input-file-input.png");
	});
});
