
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { loginTestData } from '../../dataTest/dataFile';

test.describe('Pluma - Login Tests', () => {

  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);

    await page.goto('/login');
  });

  test('TC_LOGIN_01 - Login with valid credentials', async ({ page }) => {

    const { email, password } = loginTestData.validUser;

    expect(email).toBeTruthy();
    expect(password).toBeTruthy();

    await loginPage.login(email, password);

    await expect(page).toHaveURL(/dashboard/);

    await expect(loginPage.dashboard).toBeVisible();
  });

  test('TC_LOGIN_02 - Login with invalid credentials', async () => {

    const { email, password } = loginTestData.invalidUser;

    await loginPage.login(email, password);

    await expect(loginPage.errorMessageEmail).toBeVisible();
  });

  test('TC_LOGIN_03 - Login with empty fields', async () => {

    await loginPage.loginWithEmptyFields();

    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();

    await expect(loginPage.emailInput).toBeEmpty();
    await expect(loginPage.passwordInput).toBeEmpty();
  });

  test('TC_LOGIN_04 - Login with incorrect password', async () => {

    await loginPage.login(
      loginTestData.validUser.email,
      loginTestData.invalidUser.password
    );

    await expect(loginPage.errorMessagePasword).toBeVisible();
  });

});
