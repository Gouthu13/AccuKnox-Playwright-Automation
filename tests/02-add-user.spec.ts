import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { AdminPage } from './pages/AdminPage';
import { UserManagementPage, UserData } from './pages/UserManagementPage';

test.describe('Add New User', () => {
  test('TC03: Add a New User', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);
    const userManagementPage = new UserManagementPage(page);

    // Login to the application
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await expect(page).toHaveURL(/.*dashboard/);

    // Navigate to Admin module and User Management
    await adminPage.navigateToAdmin();
    await adminPage.navigateToUserManagement();

    // Click Add User button
    await adminPage.clickAddUser();

    // Prepare user data
    const userData: UserData = {
      userRole: 'Admin',
      employeeName: 'Odis Adalwin',
      status: 'Enabled',
      username: 'testuser' + Date.now(),
      password: 'TestPassword123!',
      confirmPassword: 'TestPassword123!'
    };

    // Fill the add user form
    await userManagementPage.fillAddUserForm(userData);

    // Save the user
    await userManagementPage.saveUser();

    // Verify success message or user creation
    await expect(page.locator('.oxd-toast-container')).toBeVisible();
    
    // Store user data for later tests
    await page.context().storageState({ path: 'user-data.json' });
  });
});
