import { test, expect } from '@playwright/test';

test.describe('Project Setup Verification', () => {
  test('Verify OrangeHRM is accessible', async ({ page }) => {
    // Navigate to OrangeHRM login page
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    
    // Verify page title
    await expect(page).toHaveTitle(/OrangeHRM/);
    
    // Verify login form elements are present
    await expect(page.locator('input[name="username"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
    
    // Take a screenshot for verification
    await page.screenshot({ path: 'test-results/setup-verification.png' });
  });

  test('Verify login functionality', async ({ page }) => {
    // Navigate to login page
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    
    // Fill login form
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    
    // Click login button
    await page.locator('button[type="submit"]').click();
    
    // Wait for navigation to dashboard
    await page.waitForURL('**/dashboard**', { timeout: 10000 });
    
    // Verify we're on dashboard
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Take a screenshot
    await page.screenshot({ path: 'test-results/login-success.png' });
  });
});
