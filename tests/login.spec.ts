import { test, expect } from '../fixtures/base';
import users from '../test-data/users.json';
import { ERRORS } from '../test-data/messages';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test('TC001 - Login with valid credentials', async ({ page, loginPage }) => {
    await loginPage.login(users.standardUser.username, users.standardUser.password);
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('TC002 - Login with invalid username', async ({ page, loginPage }) => {
    await loginPage.login(users.invalidUsername.username, users.invalidUsername.password);
    await expect(loginPage.errorMessage).toHaveText(ERRORS.invalidCredentials);
    await expect(page).toHaveURL('/');
  });

  test('TC003 - Login with invalid password', async ({ page, loginPage }) => {
    await loginPage.login(users.invalidPassword.username, users.invalidPassword.password);
    await expect(loginPage.errorMessage).toHaveText(ERRORS.invalidCredentials);
    await expect(page).toHaveURL('/');
  });

  test('TC004 - Login with both fields empty', async ({ page, loginPage }) => {
    await loginPage.login('', '');
    await expect(loginPage.errorMessage).toHaveText(ERRORS.usernameRequired);
    await expect(page).toHaveURL('/');
  });

  test('TC005 - Login with empty username', async ({ page, loginPage }) => {
    await loginPage.login('', users.standardUser.password);
    await expect(loginPage.errorMessage).toHaveText(ERRORS.usernameRequired);
    await expect(page).toHaveURL('/');
  });

  test('TC006 - Login with empty password', async ({ page, loginPage }) => {
    await loginPage.login(users.standardUser.username, '');
    await expect(loginPage.errorMessage).toHaveText(ERRORS.passwordRequired);
    await expect(page).toHaveURL('/');
  });

  test('TC007 - Login with locked out user', async ({ page, loginPage }) => {
    await loginPage.login(users.lockedUser.username, users.lockedUser.password);
    await expect(loginPage.errorMessage).toHaveText(ERRORS.lockedOut);
    await expect(page).toHaveURL('/');
  });

  test('TC008 - Verify password masking', async ({ loginPage }) => {
    await loginPage.passwordInput.fill(users.standardUser.password);
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });

  test('TC009 - Verify exact error message for invalid credentials', async ({ loginPage }) => {
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);
    await expect(loginPage.errorMessage).toHaveText(ERRORS.invalidCredentials);
  });

  test('TC010 - Verify navigation after successful login', async ({ page, loginPage }) => {
    await loginPage.login(users.standardUser.username, users.standardUser.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });
});