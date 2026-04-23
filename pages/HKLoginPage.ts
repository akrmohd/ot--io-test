import { Page, expect } from '@playwright/test';

export class HerokuappLoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/login');
  }

  async login(username: string, password: string) {
    await this.page.locator('#username').fill(username);
    await this.page.locator('#password').fill(password);
    await this.page.locator('button[type="submit"]').click();
  }

  async assertFailure() {
    await expect(this.page.locator('#flash')).toBeVisible();
  }
}