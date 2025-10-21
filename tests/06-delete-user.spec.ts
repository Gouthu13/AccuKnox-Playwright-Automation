import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { AdminPage } from './pages/AdminPage';
import { UserManagementPage } from './pages/UserManagementPage';

test.describe('Delete User', () => {
  test('TC12: Delete the User', async ({ page }) => {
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

    // Search for the user to delete
    await userManagementPage.searchUser('updateduser');

    // Verify user is found before deletion
    const isUserFoundBefore = await userManagementPage.isUserFound();
    expect(isUserFoundBefore).toBe(true);

    // Delete the user
    await userManagementPage.deleteUser();

    // Confirm deletion
    await userManagementPage.confirmDelete();

    // Verify success message
    await expect(page.locator('.oxd-toast-container')).toBeVisible();

    // Search again to verify user is deleted
    await userManagementPage.searchUser('updateduser');

    // Verify user is no longer found
    const isUserFoundAfter = await userManagementPage.isUserFound();
    expect(isUserFoundAfter).toBe(false);
  });

  test('TC13: Delete Non-existent User', async ({ page }) => {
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

    // Search for a non-existent user
    await userManagementPage.searchUser('nonexistentuser12345');

    // Verify no user is found
    const isUserFound = await userManagementPage.isUserFound();
    expect(isUserFound).toBe(false);

    // Verify "No Records Found" message is displayed
    await expect(userManagementPage.noRecordsFound).toBeVisible();
  });
});
