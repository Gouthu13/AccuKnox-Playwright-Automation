import { Page } from '@playwright/test';

export class TestHelpers {
  static async waitForElementToBeVisible(page: Page, selector: string, timeout: number = 10000) {
    await page.waitForSelector(selector, { state: 'visible', timeout });
  }

  static async waitForElementToBeHidden(page: Page, selector: string, timeout: number = 10000) {
    await page.waitForSelector(selector, { state: 'hidden', timeout });
  }

  static async waitForNetworkIdle(page: Page) {
    await page.waitForLoadState('networkidle');
  }

  static async takeScreenshot(page: Page, name: string) {
    await page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
  }

  static async generateRandomString(length: number = 8): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  static async generateTimestamp(): string {
    return Date.now().toString();
  }

  static async waitForToastMessage(page: Page, timeout: number = 5000) {
    await page.waitForSelector('.oxd-toast-container', { state: 'visible', timeout });
  }

  static async clearAndFill(page: Page, selector: string, text: string) {
    await page.locator(selector).clear();
    await page.locator(selector).fill(text);
  }

  static async selectDropdownOption(page: Page, dropdownSelector: string, optionText: string) {
    await page.locator(dropdownSelector).click();
    await page.locator(`div[role="option"]:has-text("${optionText}")`).click();
  }

  static async waitForUrl(page: Page, urlPattern: string | RegExp, timeout: number = 10000) {
    await page.waitForURL(urlPattern, { timeout });
  }

  static async retryOperation<T>(
    operation: () => Promise<T>,
    maxRetries: number = 3,
    delay: number = 1000
  ): Promise<T> {
    let lastError: Error;
    
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error as Error;
        if (i < maxRetries - 1) {
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }
    
    throw lastError!;
  }
}
