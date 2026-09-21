import { Page, Locator, expect } from '@playwright/test';
import { logger } from '../utils/logger';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class FilterComponent {
  readonly sortSelect: Locator;
  readonly activeOption: Locator;

  constructor(page: Page) {
    this.sortSelect = page.locator('[data-test="product-sort-container"], .product_sort_container');
    this.activeOption = page.locator('.active_option');
  }

  /**
   * Select a sorting option from the dropdown:
   * 'az'   : Name (A to Z)
   * 'za'   : Name (Z to A)
   * 'lohi' : Price (low to high)
   * 'hilo' : Price (high to low)
   */
  async selectSortOption(option: SortOption): Promise<void> {
    logger.info(`Selecting sort option: ${option}`, 'FilterComponent');
    await this.sortSelect.selectOption(option);
  }

  async getActiveOptionText(): Promise<string> {
    const text = await this.activeOption.textContent();
    return (text || '').trim();
  }

  async expectActiveOption(expectedText: string): Promise<void> {
    await expect(this.activeOption).toHaveText(expectedText);
  }
}
