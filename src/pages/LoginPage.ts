import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { logger } from '../utils/logger';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessageContainer: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('[data-test="username"], #user-name');
    this.passwordInput = page.locator('[data-test="password"], #password');
    this.loginButton = page.locator('[data-test="login-button"], #login-button');
    this.errorMessageContainer = page.locator('[data-test="error"]');
  }

  async goto(): Promise<void> {
    await this.navigateTo('/');
  }

  async login(username: string, password: string): Promise<void> {
    logger.info(`Attempting login with username: "${username}"`, 'LoginPage');
    await this.fillField(this.usernameInput, username);
    await this.fillField(this.passwordInput, password);
    await this.clickElement(this.loginButton);
  }

  async getErrorMessage(): Promise<string> {
    return this.getElementText(this.errorMessageContainer);
  }

  async expectErrorMessage(expectedMessage: string | RegExp): Promise<void> {
    await this.expectText(this.errorMessageContainer, expectedMessage);
  }
}
