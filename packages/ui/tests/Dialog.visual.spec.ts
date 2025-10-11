import { test, expect } from "@playwright/test";

test.describe("Dialog Component Visual Tests", () => {
	test("Dialog - Default", async ({ page }) => {
		await page.goto("/iframe.html?id=components-dialog--default");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("dialog-default.png");
	});
});
