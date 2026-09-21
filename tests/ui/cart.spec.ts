import { test, expect } from '../../src/fixtures/page.fixtures';

test.describe('SauceDemo - Cart Suite (Session Bypass)', () => {
  test(
    'TC-CART-01: Added items correctly appear in the cart overview @smoke @ui',
    async ({ authProductsPage, authCartPage }) => {
      await authProductsPage.expectPageLoaded();

      // Add two specific products
      const item1 = 'Sauce Labs Backpack';
      const item2 = 'Sauce Labs Fleece Jacket';
      await authProductsPage.addItemToCartByName(item1);
      await authProductsPage.addItemToCartByName(item2);

      // Navigate to cart
      await authProductsPage.navbar.openCart();
      await authCartPage.expectUrl(/cart\.html/);

      // Verify cart content
      const itemCount = await authCartPage.getItemCount();
      expect(itemCount).toBe(2);

      const cartItems = await authCartPage.getAllItemNames();
      expect(cartItems).toContain(item1);
      expect(cartItems).toContain(item2);
    }
  );

  test(
    'TC-CART-02: Removing item from cart updates cart list and badge @regression @ui',
    async ({ authProductsPage, authCartPage }) => {
      await authProductsPage.expectPageLoaded();

      // Add two items
      await authProductsPage.addItemToCartByName('Sauce Labs Onesie');
      await authProductsPage.addItemToCartByName('Sauce Labs Bike Light');

      // Go to cart
      await authProductsPage.navbar.openCart();
      await authCartPage.expectUrl(/cart\.html/);
      expect(await authCartPage.getItemCount()).toBe(2);
      await authCartPage.navbar.expectCartBadgeCount(2);

      // Remove one item
      await authCartPage.removeItemByName('Sauce Labs Onesie');

      // Verify removal
      expect(await authCartPage.getItemCount()).toBe(1);
      const remainingItems = await authCartPage.getAllItemNames();
      expect(remainingItems).not.toContain('Sauce Labs Onesie');
      expect(remainingItems).toContain('Sauce Labs Bike Light');
      await authCartPage.navbar.expectCartBadgeCount(1);
    }
  );

  test(
    'TC-CART-03: Continue Shopping button navigates back to inventory @regression @ui',
    async ({ authProductsPage, authCartPage }) => {
      await authProductsPage.expectPageLoaded();

      // Open cart directly
      await authProductsPage.navbar.openCart();
      await authCartPage.expectUrl(/cart\.html/);

      // Click Continue Shopping
      await authCartPage.continueShopping();

      // Verify return to inventory page
      await authProductsPage.expectPageLoaded();
    }
  );
});
