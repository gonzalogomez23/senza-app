import { test, expect } from "@playwright/test";

test.describe("Accordion Component Visual Tests", () => {
	test("Accordion - Default", async ({ page }) => {
		await page.goto("/iframe.html?id=components-accordion--default");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("accordion-default.png");
	});

	test("Accordion - Multiple", async ({ page }) => {
		await page.goto("/iframe.html?id=components-accordion--multiple");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("accordion-multiple.png");
	});
});
