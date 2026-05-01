 import { test, expect } from '../fixtures/base';
import { USERS, INVALID_USERS } from '../test-data/users';

test.describe('@smoke Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should login successfully with standard user', async ({ loginPage, page }) => {
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL('/inventory.html');
  });

  test('should show error for locked out user', async ({ loginPage }) => {
    await loginPage.login(USERS.locked.username, USERS.locked.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Sorry, this user has been locked out');
  });

  test('should show error for wrong password', async ({ loginPage }) => {
    await loginPage.login(INVALID_USERS.wrongPassword.username, INVALID_USERS.wrongPassword.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username and password do not match');
  });

  test('should show error for empty credentials', async ({ loginPage }) => {
    await loginPage.login(INVALID_USERS.empty.username, INVALID_USERS.empty.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username is required');
  });

  test('should show error for empty password only', async ({ loginPage }) => {
    await loginPage.login(USERS.standard.username, '');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Password is required');
  });

  test('should login with all valid user types', async ({ loginPage, page }) => {
    const validUsers = [USERS.standard, USERS.problem, USERS.error, USERS.visual];
    for (const user of validUsers) {
      await loginPage.goto();
      await loginPage.login(user.username, user.password);
      await expect(page).toHaveURL('/inventory.html');
    }
  });
});
