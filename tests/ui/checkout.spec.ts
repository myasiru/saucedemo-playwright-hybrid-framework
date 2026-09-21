import { test, expect } from '../../src/fixtures/page.fixtures';
import { testCustomer, uiMessages } from '../../src/test-data/user.data';

test.describe('SauceDemo - Checkout Suite (Session Bypass)', () => {
  test(
    'TC-CHK-01: Form validation triggers when required customer fields are missing @regression @ui @negative',
    async ({ authProductsPage, authCartPage, authCheckoutPage }) => {
      // Add an item and go to checkout step 1
      await authProductsPage.addItemToCartByName('Sauce Labs Backpack');
      await authProductsPage.navbar.openCart();
      await authCartPage.proceedToCheckout();

      // Submit with completely empty fields
      await authCheckoutPage.continueToStepTwo();
      const firstError = await authCheckoutPage.getErrorMessage();
      expect(firstError).toContain(uiMessages.checkoutFirstNameRequired);

      // Submit with only first name
      await authCheckoutPage.fillCustomerInfo({ firstName: 'Jane' });
      await authCheckoutPage.continueToStepTwo();
      const secondError = await authCheckoutPage.getErrorMessage();
      expect(secondError).toContain(uiMessages.checkoutLastNameRequired);

      // Submit with first and last name, missing postal code
      await authCheckoutPage.fillCustomerInfo({ lastName: 'Doe' });
      await authCheckoutPage.continueToStepTwo();
      const thirdError = await authCheckoutPage.getErrorMessage();
      expect(thirdError).toContain(uiMessages.checkoutPostalCodeRequired);
    }
  );

  test(
    'TC-CHK-02: Checkout overview displays accurate item subtotal, tax, and total pricing @regression @ui',
    async ({ authProductsPage, authCartPage, authCheckoutPage }) => {
      // Add two items with known prices
      await authProductsPage.addItemToCartByName('Sauce Labs Backpack'); // $29.99
      await authProductsPage.addItemToCartByName('Sauce Labs Bike Light'); // $9.99

      await authProductsPage.navbar.openCart();
      await authCartPage.proceedToCheckout();

      // Fill valid information
      await authCheckoutPage.fillCustomerInfo(testCustomer);
      await authCheckoutPage.continueToStepTwo();

      // Verify URL is on step two
      await authCheckoutPage.expectUrl(/checkout-step-two\.html/);

      // Verify pricing breakdown
      const subtotal = await authCheckoutPage.getSubtotal();
      const tax = await authCheckoutPage.getTax();
      const total = await authCheckoutPage.getTotal();

      expect(subtotal).toBeCloseTo(39.98, 2);
      expect(tax).toBeGreaterThan(0);
      expect(total).toBeCloseTo(subtotal + tax, 2);
    }
  );

  test(
    'TC-CHK-03: Completes checkout and shows order confirmation message @smoke @ui @positive',
    async ({ authProductsPage, authCartPage, authCheckoutPage }) => {
      // Add item and navigate through checkout
      await authProductsPage.addItemToCartByName('Sauce Labs Bolt T-Shirt');
      await authProductsPage.navbar.openCart();
      await authCartPage.proceedToCheckout();

      // Step 1: Customer details
      await authCheckoutPage.fillCustomerInfo(testCustomer);
      await authCheckoutPage.continueToStepTwo();

      // Step 2: Overview and finish
      await authCheckoutPage.expectUrl(/checkout-step-two\.html/);
      await authCheckoutPage.finishCheckout();

      // Complete verification
      await authCheckoutPage.expectOrderCompleted();
      const header = await authCheckoutPage.getCompleteHeader();
      expect(header).toBe(uiMessages.orderCompleteHeader);

      const text = await authCheckoutPage.getCompleteText();
      expect(text).toBe(uiMessages.orderCompleteText);
    }
  );
});
