import { Page, expect } from '@playwright/test';

export class OrangeHRMLoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/');
  }

  async login(username: string, password: string) {
    await this.page.locator('input[name="username"]').fill(username);
    await this.page.locator('input[name="password"]').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }

  async logout() {
    await this.page.locator('.oxd-userdropdown-name').click();
    await this.page.getByRole('menuitem', { name: 'Logout' }).click();
  }

  async assertSuccess() {
    await expect(this.page).toHaveURL(/dashboard/);
  }

  async assertFailure() {
    await expect(this.page.locator('.oxd-alert-content')).toBeVisible();
  }
}