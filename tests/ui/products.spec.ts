import { test, expect } from '../../src/fixtures/page.fixtures';

test.describe('SauceDemo - Products Catalog Suite (Session Bypass)', () => {
  test(
    'TC-PROD-01: Displays full product catalog with 6 items and valid details @smoke @ui',
    async ({ authProductsPage }) => {
      await authProductsPage.expectPageLoaded();

      const itemCount = await authProductsPage.getItemCount();
      expect(itemCount).toBe(6);

      const itemNames = await authProductsPage.getAllItemNames();
      expect(itemNames).toContain('Sauce Labs Backpack');
      expect(itemNames).toContain('Sauce Labs Bike Light');
      expect(itemNames).toContain('Sauce Labs Bolt T-Shirt');

      const prices = await authProductsPage.getAllItemPrices();
      expect(prices.length).toBe(6);
      prices.forEach((price) => {
        expect(price).toBeGreaterThan(0);
      });
    }
  );

  test(
    'TC-PROD-02: Sorts products by price low-to-high correctly @regression @ui',
    async ({ authProductsPage }) => {
      await authProductsPage.expectPageLoaded();

      // Sort by Price (low to high)
      await authProductsPage.filter.selectSortOption('lohi');
      await authProductsPage.filter.expectActiveOption('Price (low to high)');

      // Extract sorted prices and verify ascending order
      const sortedPrices = await authProductsPage.getAllItemPrices();
      expect(sortedPrices.length).toBe(6);

      for (let i = 0; i < sortedPrices.length - 1; i++) {
        expect(sortedPrices[i]).toBeLessThanOrEqual(sortedPrices[i + 1]);
      }
    }
  );

  test(
    'TC-PROD-03: Adding items to cart updates navbar cart badge count @smoke @ui',
    async ({ authProductsPage }) => {
      await authProductsPage.expectPageLoaded();

      // Initial badge should be hidden (0 items)
      await authProductsPage.navbar.expectCartBadgeCount(0);

      // Add first item
      await authProductsPage.addItemToCartByName('Sauce Labs Backpack');
      await authProductsPage.navbar.expectCartBadgeCount(1);

      // Add second item
      await authProductsPage.addItemToCartByName('Sauce Labs Bike Light');
      await authProductsPage.navbar.expectCartBadgeCount(2);

      // Remove an item and verify badge decrements
      await authProductsPage.removeItemByName('Sauce Labs Backpack');
      await authProductsPage.navbar.expectCartBadgeCount(1);
    }
  );
});
