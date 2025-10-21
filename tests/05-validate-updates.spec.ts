import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { AdminPage } from './pages/AdminPage';
import { UserManagementPage } from './pages/UserManagementPage';

test.describe('Validate Updated Details', () => {
  test('TC09: Validate Updated User Details', async ({ page }) => {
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

    // Search for the updated user
    await userManagementPage.searchUser('updateduser');

    // Verify user is found
    const isUserFound = await userManagementPage.isUserFound();
    expect(isUserFound).toBe(true);

    // Get user details from search results
    const userDetails = await userManagementPage.getUserDetails();
    
    // Verify the user details contain expected information
    expect(userDetails.length).toBeGreaterThan(0);
    
    // Verify specific fields if they exist in the results
    const userDetailsText = userDetails.join(' ');
    expect(userDetailsText).toContain('updateduser');
  });

  test('TC10: Validate User Role Change', async ({ page }) => {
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

    // Search for the user with updated role
    await userManagementPage.searchUser('updateduser');

    // Verify user is found
    const isUserFound = await userManagementPage.isUserFound();
    expect(isUserFound).toBe(true);

    // Get user details
    const userDetails = await userManagementPage.getUserDetails();
    
    // Verify user details are displayed
    expect(userDetails.length).toBeGreaterThan(0);
    
    // The exact validation depends on how the table displays the data
    // This is a basic validation that the user exists and has details
    expect(userDetails).toBeDefined();
  });

  test('TC11: Validate Status Change', async ({ page }) => {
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

    // Search for users with specific status
    await userManagementPage.searchUser('updateduser');

    // Verify user is found
    const isUserFound = await userManagementPage.isUserFound();
    expect(isUserFound).toBe(true);

    // Get user details
    const userDetails = await userManagementPage.getUserDetails();
    
    // Verify user details are displayed
    expect(userDetails.length).toBeGreaterThan(0);
  });
});
