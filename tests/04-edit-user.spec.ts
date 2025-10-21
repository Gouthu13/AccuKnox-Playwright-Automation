import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { AdminPage } from './pages/AdminPage';
import { UserManagementPage, UserData } from './pages/UserManagementPage';

test.describe('Edit User Details', () => {
  test('TC07: Edit all possible User Details', async ({ page }) => {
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

    // Search for a user to edit (using a known test user)
    await userManagementPage.searchUser('testuser');

    // Verify user is found
    const isUserFound = await userManagementPage.isUserFound();
    expect(isUserFound).toBe(true);

    // Click Edit button
    await userManagementPage.editUser();

    // Update user details
    const updatedUserData: Partial<UserData> = {
      userRole: 'ESS',
      status: 'Disabled',
      username: 'updateduser' + Date.now()
    };

    await userManagementPage.updateUserDetails(updatedUserData);

    // Save the changes
    await userManagementPage.saveUserChanges();

    // Verify success message
    await expect(page.locator('.oxd-toast-container')).toBeVisible();
  });

  test('TC08: Edit User Role Only', async ({ page }) => {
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

    // Search for a user to edit
    await userManagementPage.searchUser('updateduser');

    // Verify user is found
    const isUserFound = await userManagementPage.isUserFound();
    expect(isUserFound).toBe(true);

    // Click Edit button
    await userManagementPage.editUser();

    // Update only user role
    const updatedUserData: Partial<UserData> = {
      userRole: 'Admin'
    };

    await userManagementPage.updateUserDetails(updatedUserData);

    // Save the changes
    await userManagementPage.saveUserChanges();

    // Verify success message
    await expect(page.locator('.oxd-toast-container')).toBeVisible();
  });
});
