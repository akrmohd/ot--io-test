import { test, expect } from '@playwright/test';
import { HerokuappLoginPage } from '../../pages/HKLoginPage';
import { payloads } from '../../utils/payloads';

test.describe('Input Validation Tests', () => {

  test('Script Injection', async ({ page }) => {
    const app = new HerokuappLoginPage(page);

    for (const p of payloads.script) {
      await app.goto();

      page.on('dialog', () => {
        throw new Error('XSS Triggered');
      });

      await app.login(p, 'pass');

      const content = await page.content();
      expect(content).not.toContain('<script>');
    }
  });

  test('HTML Injection', async ({ page }) => {
    const app = new HerokuappLoginPage(page);

    for (const p of payloads.html) {
      await app.goto();
      await app.login(p, 'pass');

      await app.assertFailure();
    }
  });

  test('Long Input', async ({ page }) => {
    const app = new HerokuappLoginPage(page);

    await app.goto();
    await app.login(payloads.long, 'pass');

    await app.assertFailure();
  });

});