import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { CustomerInfo } from '../test-data/user.data';
import { logger } from '../utils/logger';

export class CheckoutPage extends BasePage {
  // Step 1: Your Information
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessageContainer: Locator;

  // Step 2: Overview
  readonly summarySubtotalLabel: Locator;
  readonly summaryTaxLabel: Locator;
  readonly summaryTotalLabel: Locator;
  readonly finishButton: Locator;

  // Complete
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);

    // Step 1
    this.firstNameInput = page.locator('[data-test="firstName"], #first-name');
    this.lastNameInput = page.locator('[data-test="lastName"], #last-name');
    this.postalCodeInput = page.locator('[data-test="postalCode"], #postal-code');
    this.continueButton = page.locator('[data-test="continue"], #continue');
    this.cancelButton = page.locator('[data-test="cancel"], #cancel');
    this.errorMessageContainer = page.locator('[data-test="error"]');

    // Step 2
    this.summarySubtotalLabel = page.locator('[data-test="subtotal-label"], .summary_subtotal_label');
    this.summaryTaxLabel = page.locator('[data-test="tax-label"], .summary_tax_label');
    this.summaryTotalLabel = page.locator('[data-test="total-label"], .summary_total_label');
    this.finishButton = page.locator('[data-test="finish"], #finish');

    // Complete
    this.completeHeader = page.locator('[data-test="complete-header"], .complete-header');
    this.completeText = page.locator('[data-test="complete-text"], .complete-text');
    this.backHomeButton = page.locator('[data-test="back-to-products"], #back-to-products');
  }

  async gotoStepOne(): Promise<void> {
    await this.navigateTo('/checkout-step-one.html');
  }

  async fillCustomerInfo(info: Partial<CustomerInfo>): Promise<void> {
    logger.info(`Entering customer info: ${JSON.stringify(info)}`, 'CheckoutPage');
    if (info.firstName !== undefined) {
      await this.fillField(this.firstNameInput, info.firstName);
    }
    if (info.lastName !== undefined) {
      await this.fillField(this.lastNameInput, info.lastName);
    }
    if (info.postalCode !== undefined) {
      await this.fillField(this.postalCodeInput, info.postalCode);
    }
  }

  async continueToStepTwo(): Promise<void> {
    logger.info('Clicking continue to step 2', 'CheckoutPage');
    await this.clickElement(this.continueButton);
  }

  async getErrorMessage(): Promise<string> {
    return this.getElementText(this.errorMessageContainer);
  }

  private parsePriceFromText(text: string | null): number {
    if (!text) return 0;
    const match = text.match(/\$([0-9]+\.[0-9]{2})/);
    return match ? parseFloat(match[1]) : 0;
  }

  async getSubtotal(): Promise<number> {
    const text = await this.getElementText(this.summarySubtotalLabel);
    return this.parsePriceFromText(text);
  }

  async getTax(): Promise<number> {
    const text = await this.getElementText(this.summaryTaxLabel);
    return this.parsePriceFromText(text);
  }

  async getTotal(): Promise<number> {
    const text = await this.getElementText(this.summaryTotalLabel);
    return this.parsePriceFromText(text);
  }

  async finishCheckout(): Promise<void> {
    logger.info('Clicking finish to complete order', 'CheckoutPage');
    await this.clickElement(this.finishButton);
  }

  async getCompleteHeader(): Promise<string> {
    return this.getElementText(this.completeHeader);
  }

  async getCompleteText(): Promise<string> {
    return this.getElementText(this.completeText);
  }

  async expectOrderCompleted(): Promise<void> {
    await this.expectUrl(/checkout-complete\.html/);
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
    await expect(this.backHomeButton).toBeVisible();
  }

  async backToProducts(): Promise<void> {
    logger.info('Clicking Back Home button', 'CheckoutPage');
    await this.clickElement(this.backHomeButton);
  }
}
