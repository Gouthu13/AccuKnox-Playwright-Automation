import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { AdminPage } from './pages/AdminPage';

test.describe('OrangeHRM Login and Navigation', () => {
  test('TC01: Navigate to Admin Module', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);

    // Navigate to login page
    await loginPage.goto();

    // Login with valid credentials
    await loginPage.login('Admin', 'admin123');

    // Verify login is successful
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Navigate to Admin module
    await adminPage.navigateToAdmin();
    
    // Verify we're in Admin module
    await expect(page).toHaveURL(/.*admin/);
    
    // Navigate to User Management
    await adminPage.navigateToUserManagement();
    
    // Verify we're in User Management section
    await expect(page).toHaveURL(/.*viewSystemUsers/);
  });

  test('TC02: Login with Invalid Credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Navigate to login page
    await loginPage.goto();

    // Login with invalid credentials
    await loginPage.login('InvalidUser', 'InvalidPassword');

    // Verify error message is displayed
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Invalid credentials');
  });
});
