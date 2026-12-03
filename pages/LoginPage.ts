import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessagePasword: Locator;
  readonly errorMessageEmail : Locator;
  readonly dashboard: Locator;

  constructor(page: Page) {
    super(page);

    this.emailInput = page.locator('[name="email"]');
    this.passwordInput = page.locator('[name="password"]');
    this.loginButton = page.getByText('Sign in');
    this.errorMessagePasword = page.getByText('The password you entered is not correct. Please try again.', { exact: true });
    this.errorMessageEmail =  page.locator('div.go3958317564');
    this.dashboard = page.locator('p').filter({ hasText: 'Dashboard' }).first();
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
   async loginWithEmptyFields() {
    await this.loginButton.click();
  }

  async isDashboardDisplayed() {
    return await this.dashboard.isVisible();
  }

  async getErrorMessagePasword() {
    return await this.errorMessagePasword.textContent();
  }
  async getErrorMessageEmail() {
    return await this.errorMessageEmail.textContent();
  }
}
