import { test, expect } from "@playwright/test";

test.describe("Label Component Visual Tests", () => {
	test("Label - Default", async ({ page }) => {
		await page.goto("/iframe.html?id=components-label--default");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("label-default.png");
	});

	test("Label - WithInput", async ({ page }) => {
		await page.goto("/iframe.html?id=components-label--with-input");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("label-with-input.png");
	});

	test("Label - WithCheckbox", async ({ page }) => {
		await page.goto("/iframe.html?id=components-label--with-checkbox");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("label-with-checkbox.png");
	});

	test("Label - WithRadio", async ({ page }) => {
		await page.goto("/iframe.html?id=components-label--with-radio");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("label-with-radio.png");
	});

	test("Label - WithTextarea", async ({ page }) => {
		await page.goto("/iframe.html?id=components-label--with-textarea");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("label-with-textarea.png");
	});

	test("Label - WithSelect", async ({ page }) => {
		await page.goto("/iframe.html?id=components-label--with-select");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("label-with-select.png");
	});

	test("Label - Required", async ({ page }) => {
		await page.goto("/iframe.html?id=components-label--required");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("label-required.png");
	});

	test("Label - Disabled", async ({ page }) => {
		await page.goto("/iframe.html?id=components-label--disabled");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("label-disabled.png");
	});
});
