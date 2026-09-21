import { Page, Locator, expect } from '@playwright/test';
import { logger } from '../utils/logger';

export class NavbarComponent {
  readonly appLogo: Locator;
  readonly shoppingCartLink: Locator;
  readonly shoppingCartBadge: Locator;
  readonly burgerMenuBtn: Locator;
  readonly logoutLink: Locator;
  readonly allItemsLink: Locator;
  readonly resetAppStateLink: Locator;
  readonly closeMenuBtn: Locator;

  constructor(page: Page) {
    this.appLogo = page.locator('.app_logo');
    this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"], .shopping_cart_link');
    this.shoppingCartBadge = page.locator('[data-test="shopping-cart-badge"], .shopping_cart_badge');
    this.burgerMenuBtn = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.allItemsLink = page.locator('#inventory_sidebar_link');
    this.resetAppStateLink = page.locator('#reset_sidebar_link');
    this.closeMenuBtn = page.locator('#react-burger-cross-btn');
  }

  async openCart(): Promise<void> {
    logger.info('Opening shopping cart', 'NavbarComponent');
    await this.shoppingCartLink.click();
  }

  async getCartBadgeCount(): Promise<number> {
    const isVisible = await this.shoppingCartBadge.isVisible();
    if (!isVisible) {
      return 0;
    }
    const text = await this.shoppingCartBadge.textContent();
    return parseInt(text?.trim() || '0', 10);
  }

  async expectCartBadgeCount(expectedCount: number): Promise<void> {
    if (expectedCount === 0) {
      await expect(this.shoppingCartBadge).toBeHidden();
    } else {
      await expect(this.shoppingCartBadge).toBeVisible();
      await expect(this.shoppingCartBadge).toHaveText(String(expectedCount));
    }
  }

  async openMenu(): Promise<void> {
    logger.info('Opening burger menu', 'NavbarComponent');
    await this.burgerMenuBtn.click();
    await this.logoutLink.waitFor({ state: 'visible' });
  }

  async logout(): Promise<void> {
    logger.info('Logging out via navbar menu', 'NavbarComponent');
    await this.openMenu();
    await this.logoutLink.click();
  }
}
