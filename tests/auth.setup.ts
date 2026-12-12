import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import users from '../test-data/users.json';

const authFile = 'playwright/.auth/user.json';

setup('authenticate as standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.standardUser.username, users.standardUser.password);
  await expect(page).toHaveURL(/inventory\.html/);
  await page.context().storageState({ path: authFile });
});