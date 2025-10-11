import { test, expect } from "@playwright/test";

test.describe("Tabs Component Visual Tests", () => {
	test("Tabs - Default", async ({ page }) => {
		await page.goto("/iframe.html?id=components-tabs--default");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("tabs-default.png");
	});

	test("Tabs - WithThreeTabs", async ({ page }) => {
		await page.goto("/iframe.html?id=components-tabs--with-three-tabs");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("tabs-with-three-tabs.png");
	});

	test("Tabs - CompactTabs", async ({ page }) => {
		await page.goto("/iframe.html?id=components-tabs--compact-tabs");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("tabs-compact-tabs.png");
	});

	test("Tabs - WithDisabledTab", async ({ page }) => {
		await page.goto("/iframe.html?id=components-tabs--with-disabled-tab");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("tabs-with-disabled-tab.png");
	});
});
