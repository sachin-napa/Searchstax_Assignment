const { test, expect } = require("@playwright/test");
const LoginPage = require("../pages/LoginPage");
const HomePage = require("../pages/HomePage");
const fs = require("fs");
const menuOptions = [
    "All Items",
    "About",
    "Logout",
    "Reset App State"
  ];
test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.login(process.env.USERNAME, process.env.PASSWORD);
});

test("UI Test 1 -  Sort products by price", async ({ page }) => {
  await expect(page).toHaveURL(/inventory/);
  const home = new HomePage(page);
  await home.openFilter();
  const prices = await home.getAllPrices();
  console.log("UI Prices:", prices);
  const sortedPrices = [...prices].sort((a, b) => a - b);
  expect(prices).toEqual(sortedPrices);
});

test("UI Test 2 - Search product", async ({ page }) => {
  const home = new HomePage(page);
  await expect(page.locator(".inventory_item")).toHaveCount(6);
});

test("UI Test 3 - Add product to cart", async ({ page }) => {
  const home = new HomePage(page);
  await home.openProduct();
  await home.addToCart();
  await home.goToCart();
  await expect(page.locator(".cart_quantity")).toHaveText("1");
  await page.waitForTimeout(2000);
  await page.locator("#remove-sauce-labs-backpack").click();
});

test("UI Test 4 - verify the menu options ", async ({ page }) => {
  // await page.waitForTimeout(5000);
  const home = new HomePage(page);
  await home.openMenu();
  await expect(page.locator(`[class="bm-item-list"] a`)).toHaveCount(4);
  menuOptions.forEach(async (option) => {
    await expect(page.locator(`[class="bm-item-list"] a:has-text("${option}")`)).toBeVisible();
  });
});