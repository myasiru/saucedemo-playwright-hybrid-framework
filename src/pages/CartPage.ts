import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { NavbarComponent } from '../components/NavbarComponent';
import { logger } from '../utils/logger';

export class CartPage extends BasePage {
  readonly navbar: NavbarComponent;

  readonly cartItems: Locator;
  readonly cartItemNames: Locator;
  readonly cartItemPrices: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;
  readonly cartList: Locator;

  constructor(page: Page) {
    super(page);
    this.navbar = new NavbarComponent(page);
    this.cartList = page.locator('[data-test="cart-list"], .cart_list');
    this.cartItems = this.cartList.locator('.cart_item');
    this.cartItemNames = this.cartList.locator('[data-test="inventory-item-name"], .inventory_item_name');
    this.cartItemPrices = this.cartList.locator('[data-test="inventory-item-price"], .inventory_item_price');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"], #continue-shopping');
    this.checkoutButton = page.locator('[data-test="checkout"], #checkout');
  }

  async goto(): Promise<void> {
    await this.navigateTo('/cart.html');
  }

  async getItemCount(): Promise<number> {
    await this.waitForVisible(this.cartList);
    return this.cartItems.count();
  }

  async getAllItemNames(): Promise<string[]> {
    const elements = await this.cartItemNames.all();
    const names: string[] = [];
    for (const el of elements) {
      const text = await el.textContent();
      if (text) {
        names.push(text.trim());
      }
    }
    return names;
  }

  private getItemRowByName(itemName: string): Locator {
    return this.cartItems.filter({
      has: this.page.locator('.inventory_item_name', { hasText: itemName }),
    });
  }

  async removeItemByName(itemName: string): Promise<void> {
    logger.info(`Removing item from cart: "${itemName}"`, 'CartPage');
    const itemRow = this.getItemRowByName(itemName);
    const removeBtn = itemRow.locator('button:has-text("Remove"), [data-test^="remove"]');
    await this.clickElement(removeBtn);
  }

  async continueShopping(): Promise<void> {
    logger.info('Clicking Continue Shopping', 'CartPage');
    await this.clickElement(this.continueShoppingButton);
  }

  async proceedToCheckout(): Promise<void> {
    logger.info('Clicking Checkout button', 'CartPage');
    await this.clickElement(this.checkoutButton);
  }
}
