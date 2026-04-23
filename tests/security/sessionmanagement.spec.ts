import { test, expect } from '@playwright/test';
import { OrangeHRMLoginPage } from '../../pages/OHRMLoginPage';
import { orangeHRMUser } from '../../test-data/credentials';
import { SessionHelper } from '../../utils/sessionHelper';

const STATE = 'session.json';

test.describe('Session Tests', () => {

  test('Session invalid after logout', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    const login = new OrangeHRMLoginPage(page);

    await login.goto();
    await login.login(orangeHRMUser.username, orangeHRMUser.password);

    await SessionHelper.save(context, STATE);

    await login.logout();

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    await expect(page).not.toHaveURL(/dashboard/);

    const reused = await SessionHelper.create(browser, STATE);
    const reusedPage = await reused.newPage();

    await reusedPage.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    await expect(reusedPage).not.toHaveURL(/dashboard/);
  });

});