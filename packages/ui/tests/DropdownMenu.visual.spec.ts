import { test, expect } from "@playwright/test";

test.describe("DropdownMenu Component Visual Tests", () => {
	test("DropdownMenu - Default", async ({ page }) => {
		await page.goto("/iframe.html?id=components-dropdown-menu--default");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("dropdown-menu-default.png");
	});

	test("DropdownMenu - WithRadioGroup", async ({ page }) => {
		await page.goto("/iframe.html?id=components-dropdown-menu--with-radio-group");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("dropdown-menu-with-radio-group.png");
	});

	test("DropdownMenu - WithSubMenus", async ({ page }) => {
		await page.goto("/iframe.html?id=components-dropdown-menu--with-sub-menus");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("dropdown-menu-with-sub-menus.png");
	});

	test("DropdownMenu - WithGroups", async ({ page }) => {
		await page.goto("/iframe.html?id=components-dropdown-menu--with-groups");
		await page.waitForLoadState("networkidle");
		await expect(page).toHaveScreenshot("dropdown-menu-with-groups.png");
	});
});
