import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { AdminPage } from './pages/AdminPage';
import { UserManagementPage } from './pages/UserManagementPage';

test.describe('Search User', () => {
  test('TC04: Search the Newly Created User', async ({ page }) => {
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

    // Search for the user by username (using a known test user)
    const testUsername = 'testuser' + Date.now();
    await userManagementPage.searchUser(testUsername);

    // Verify search results
    const isUserFound = await userManagementPage.isUserFound();
    expect(isUserFound).toBe(true);

    // Verify user details in search results
    const userDetails = await userManagementPage.getUserDetails();
    expect(userDetails.length).toBeGreaterThan(0);
  });

  test('TC05: Search User by Employee Name', async ({ page }) => {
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

    // Search for user by employee name
    await userManagementPage.searchUserByEmployeeName('Odis Adalwin');

    // Verify search results
    const isUserFound = await userManagementPage.isUserFound();
    expect(isUserFound).toBe(true);
  });

  test('TC06: Reset Search', async ({ page }) => {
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

    // Perform a search first
    await userManagementPage.searchUser('testuser');

    // Reset the search
    await userManagementPage.resetSearch();

    // Verify search fields are cleared
    await expect(userManagementPage.searchUsernameInput).toHaveValue('');
  });
});
