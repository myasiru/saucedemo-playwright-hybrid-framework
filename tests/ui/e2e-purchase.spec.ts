import { test, expect } from '../../src/fixtures/page.fixtures';
import { testCustomer, uiMessages, uiUsers } from '../../src/test-data/user.data';

test.describe('SauceDemo - End-to-End Purchase Flow', () => {
  test(
    'TC-E2E-01: Complete end-to-end user purchase journey from login to order confirmation @smoke @regression @ui',
    async ({ loginPage, productsPage, cartPage, checkoutPage, page }) => {
      // Step 1: Clear any existing session/cart state and navigate to login
      await loginPage.goto();
      // Clear localStorage to ensure a clean cart state (avoids state bleed from parallel tests)
      await page.evaluate(() => window.localStorage.clear());

      await loginPage.login(uiUsers.standardUser.username, uiUsers.standardUser.password);
      await productsPage.expectPageLoaded();

      // Step 2: Browse and add exactly 2 items to cart
      await productsPage.addItemToCartByName('Sauce Labs Backpack');
      await productsPage.addItemToCartByName('Sauce Labs Fleece Jacket');
      await productsPage.navbar.expectCartBadgeCount(2);

      // Step 3: Open cart and review selections
      await productsPage.navbar.openCart();
      await cartPage.expectUrl(/cart\.html/);
      expect(await cartPage.getItemCount()).toBe(2);
      const itemsInCart = await cartPage.getAllItemNames();
      expect(itemsInCart).toContain('Sauce Labs Backpack');
      expect(itemsInCart).toContain('Sauce Labs Fleece Jacket');

      // Step 4: Proceed to checkout and fill details
      await cartPage.proceedToCheckout();
      await checkoutPage.expectUrl(/checkout-step-one\.html/);
      await checkoutPage.fillCustomerInfo(testCustomer);
      await checkoutPage.continueToStepTwo();

      // Step 5: Review order totals on overview step
      await checkoutPage.expectUrl(/checkout-step-two\.html/);
      const subtotal = await checkoutPage.getSubtotal();
      const tax = await checkoutPage.getTax();
      const total = await checkoutPage.getTotal();
      expect(subtotal).toBeGreaterThan(0);
      expect(tax).toBeGreaterThan(0);
      expect(total).toBeCloseTo(subtotal + tax, 2);

      // Step 6: Finalize purchase and assert confirmation
      await checkoutPage.finishCheckout();
      await checkoutPage.expectOrderCompleted();
      expect(await checkoutPage.getCompleteHeader()).toBe(uiMessages.orderCompleteHeader);

      // Step 7: Return back to inventory and verify cart is empty
      await checkoutPage.backToProducts();
      await productsPage.expectPageLoaded();
      await productsPage.navbar.expectCartBadgeCount(0);
    }
  );
});
