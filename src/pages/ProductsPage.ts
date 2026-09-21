import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { NavbarComponent } from '../components/NavbarComponent';
import { FilterComponent } from '../components/FilterComponent';
import { logger } from '../utils/logger';

export class ProductsPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly filter: FilterComponent;

  readonly inventoryContainer: Locator;
  readonly inventoryItems: Locator;
  readonly inventoryItemNames: Locator;
  readonly inventoryItemPrices: Locator;
  readonly pageTitle: Locator;

  constructor(page: Page) {
    super(page);
    this.navbar = new NavbarComponent(page);
    this.filter = new FilterComponent(page);

    this.inventoryContainer = page.locator('.inventory_container');
    this.inventoryItems = page.locator('[data-test="inventory-item"], .inventory_item');
    this.inventoryItemNames = page.locator('[data-test="inventory-item-name"], .inventory_item_name');
    this.inventoryItemPrices = page.locator('[data-test="inventory-item-price"], .inventory_item_price');
    this.pageTitle = page.locator('[data-test="title"], .title');
  }

  async goto(): Promise<void> {
    await this.navigateTo('/inventory.html');
  }

  async getItemCount(): Promise<number> {
    await this.waitForVisible(this.inventoryContainer);
    return this.inventoryItems.count();
  }

  async getAllItemNames(): Promise<string[]> {
    await this.waitForVisible(this.inventoryContainer);
    const elements = await this.inventoryItemNames.all();
    const names: string[] = [];
    for (const el of elements) {
      const text = await el.textContent();
      if (text) {
        names.push(text.trim());
      }
    }
    return names;
  }

  async getAllItemPrices(): Promise<number[]> {
    await this.waitForVisible(this.inventoryContainer);
    const elements = await this.inventoryItemPrices.all();
    const prices: number[] = [];
    for (const el of elements) {
      const text = await el.textContent();
      if (text) {
        // Parse "$29.99" -> 29.99
        const cleanPrice = parseFloat(text.replace('$', '').trim());
        prices.push(cleanPrice);
      }
    }
    return prices;
  }

  private getItemCardByName(itemName: string): Locator {
    return this.inventoryItems.filter({
      has: this.page.locator('.inventory_item_name', { hasText: itemName }),
    });
  }

  async addItemToCartByName(itemName: string): Promise<void> {
    logger.info(`Adding item to cart: "${itemName}"`, 'ProductsPage');
    const itemCard = this.getItemCardByName(itemName);
    const addBtn = itemCard.locator('button:has-text("Add to cart"), [data-test^="add-to-cart"]');
    await this.clickElement(addBtn);
  }

  async removeItemByName(itemName: string): Promise<void> {
    logger.info(`Removing item from cart: "${itemName}"`, 'ProductsPage');
    const itemCard = this.getItemCardByName(itemName);
    const removeBtn = itemCard.locator('button:has-text("Remove"), [data-test^="remove"]');
    await this.clickElement(removeBtn);
  }

  async addItemToCartByIndex(index: number): Promise<void> {
    logger.info(`Adding item to cart at index: ${index}`, 'ProductsPage');
    const itemCard = this.inventoryItems.nth(index);
    const addBtn = itemCard.locator('button:has-text("Add to cart"), [data-test^="add-to-cart"]');
    await this.clickElement(addBtn);
  }

  async expectPageLoaded(): Promise<void> {
    await this.expectUrl(/inventory\.html/);
    await this.expectVisible(this.inventoryContainer);
    await expect(this.pageTitle).toHaveText('Products');
  }
}
