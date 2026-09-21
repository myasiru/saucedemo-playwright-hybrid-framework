import { test as baseTest, expect, Page } from '@playwright/test';
import { ApiClient } from '../api/apiClient';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { envConfig } from '../config/env.config';
import { logger } from '../utils/logger';

export interface CustomFixtures {
  // API client
  apiClient: ApiClient;

  // Standard Page Objects (using default page without session)
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;

  // Authenticated Session Bypass
  authenticatedPage: Page;
  authProductsPage: ProductsPage;
  authCartPage: CartPage;
  authCheckoutPage: CheckoutPage;
}

export const test = baseTest.extend<CustomFixtures>({
  // Standalone API Client
  apiClient: async ({ request }, use) => {
    const client = new ApiClient(request, envConfig.baseUrlAPI);
    await use(client);
  },

  // Base Page Objects
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  // Fast Login / Session Bypass Fixture
  authenticatedPage: async ({ browser }, use) => {
    logger.info('Initializing authenticated browser context (session bypass)', 'Fixtures');
    const context = await browser.newContext({
      baseURL: envConfig.baseUrlUI,
    });

    // Inject SauceDemo session cookies to bypass UI login
    await context.addCookies([
      {
        name: 'session-username',
        value: envConfig.standardUser,
        domain: 'www.saucedemo.com',
        path: '/',
      },
      {
        name: 'session-username',
        value: envConfig.standardUser,
        domain: '.saucedemo.com',
        path: '/',
      },
    ]);

    const page = await context.newPage();

    // Also inject session-username into localStorage on initialization
    await page.addInitScript((username: string) => {
      window.localStorage.setItem('session-username', username);
    }, envConfig.standardUser);

    // Navigate directly to inventory
    await page.goto('/inventory.html', { waitUntil: 'domcontentloaded' });

    await use(page);

    await context.close();
  },

  // Pre-authenticated Page Objects bound to the authenticatedPage session
  authProductsPage: async ({ authenticatedPage }, use) => {
    await use(new ProductsPage(authenticatedPage));
  },

  authCartPage: async ({ authenticatedPage }, use) => {
    await use(new CartPage(authenticatedPage));
  },

  authCheckoutPage: async ({ authenticatedPage }, use) => {
    await use(new CheckoutPage(authenticatedPage));
  },
});

export { expect };
