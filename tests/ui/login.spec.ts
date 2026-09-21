import { test, expect } from '../../src/fixtures/page.fixtures';
import { uiUsers, uiMessages } from '../../src/test-data/user.data';

test.describe('SauceDemo - UI Login Suite', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test(
    'TC-LOGIN-01: Successful login with valid credentials navigates to inventory @smoke @ui @positive',
    async ({ loginPage, page }) => {
      await loginPage.login(uiUsers.standardUser.username, uiUsers.standardUser.password);

      // Verify redirection to inventory page
      await expect(page).toHaveURL(/inventory\.html/);
      const title = page.locator('[data-test="title"], .title');
      await expect(title).toBeVisible();
      await expect(title).toHaveText('Products');
    }
  );

  test(
    'TC-LOGIN-02: Login fails with invalid password displaying error banner @regression @ui @negative',
    async ({ loginPage }) => {
      await loginPage.login(uiUsers.standardUser.username, uiUsers.invalidUser.password);

      // Verify error message
      await loginPage.expectErrorMessage(new RegExp(uiMessages.invalidCredentialsError));
    }
  );

  test(
    'TC-LOGIN-03: Locked-out user cannot log in and sees lock warning @regression @ui @negative',
    async ({ loginPage }) => {
      await loginPage.login(uiUsers.lockedOutUser.username, uiUsers.lockedOutUser.password);

      // Verify locked out error message
      await loginPage.expectErrorMessage(uiMessages.lockedOutError);
    }
  );
});
