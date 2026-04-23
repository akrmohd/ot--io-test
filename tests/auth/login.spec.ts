import { test } from '@playwright/test';
import { OrangeHRMLoginPage } from '../../pages/OHRMLoginPage';
import { orangeHRMUser, invalidUser } from '../../test-data/credentials';
import { SecurityDetector } from '../../utils/detector';

test.describe('OrangeHRM Login Tests', () => {

  test('Valid Login', async ({ page }) => {
    const login = new OrangeHRMLoginPage(page);

    await login.goto();
    await login.login(orangeHRMUser.username, orangeHRMUser.password);

    const security = await SecurityDetector.detect(page);

    if (security.captcha || security.mfa) {
      test.skip();
    }

    await login.assertSuccess();
  });

  test('Invalid Login', async ({ page }) => {
    const login = new OrangeHRMLoginPage(page);

    await login.goto();
    await login.login(invalidUser.username, invalidUser.password);

    await login.assertFailure();
  });

});