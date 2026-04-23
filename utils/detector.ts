import { Page } from '@playwright/test';

export class SecurityDetector {
  static async detect(page: Page) {
    return {
      captcha: await page.locator('iframe[src*="captcha"]').isVisible().catch(() => false),
      mfa: await page.locator('text=/otp|verify/i').isVisible().catch(() => false),
    };
  }
}