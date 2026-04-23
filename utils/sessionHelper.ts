import { BrowserContext } from '@playwright/test';

export class SessionHelper {
  static async save(context: BrowserContext, file: string) {
    await context.storageState({ path: file });
  }

  static async create(browser: any, file: string) {
    return await browser.newContext({ storageState: file });
  }
}