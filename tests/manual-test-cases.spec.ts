import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { AdminPage } from './pages/AdminPage';
import { UserManagementPage, UserData } from './pages/UserManagementPage';

test.describe('OrangeHRM User Management - Manual Test Cases', () => {
  
  test('Manual Test Case 1: Navigate to Admin Module', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);

    // Step 1: Login to the application
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    
    // Step 2: Verify login is successful
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Step 3: Navigate to Admin module
    await adminPage.navigateToAdmin();
    
    // Step 4: Verify we're in Admin module
    await expect(page).toHaveURL(/.*admin/);
    
    // Step 5: Navigate to User Management
    await adminPage.navigateToUserManagement();
    
    // Step 6: Verify we're in User Management section
    await expect(page).toHaveURL(/.*viewSystemUsers/);
  });

  test('Manual Test Case 2: Add a New User', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);
    const userManagementPage = new UserManagementPage(page);

    // Step 1: Login and navigate to User Management
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await adminPage.navigateToAdmin();
    await adminPage.navigateToUserManagement();

    // Step 2: Click Add User button
    await adminPage.clickAddUser();

    // Step 3: Fill user details
    const userData: UserData = {
      userRole: 'Admin',
      employeeName: 'Odis Adalwin',
      status: 'Enabled',
      username: `newuser${Date.now()}`,
      password: 'TestPassword123!',
      confirmPassword: 'TestPassword123!'
    };

    await userManagementPage.fillAddUserForm(userData);

    // Step 4: Save the user
    await userManagementPage.saveUser();

    // Step 5: Verify success message
    await expect(page.locator('.oxd-toast-container')).toBeVisible();
  });

  test('Manual Test Case 3: Search the Newly Created User', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);
    const userManagementPage = new UserManagementPage(page);

    // Step 1: Login and navigate to User Management
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await adminPage.navigateToAdmin();
    await adminPage.navigateToUserManagement();

    // Step 2: Search for a specific user
    const searchUsername = 'newuser';
    await userManagementPage.searchUser(searchUsername);

    // Step 3: Verify search results
    const isUserFound = await userManagementPage.isUserFound();
    expect(isUserFound).toBe(true);

    // Step 4: Verify user details in results
    const userDetails = await userManagementPage.getUserDetails();
    expect(userDetails.length).toBeGreaterThan(0);
  });

  test('Manual Test Case 4: Edit all possible User Details', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);
    const userManagementPage = new UserManagementPage(page);

    // Step 1: Login and navigate to User Management
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await adminPage.navigateToAdmin();
    await adminPage.navigateToUserManagement();

    // Step 2: Search for a user to edit
    await userManagementPage.searchUser('newuser');

    // Step 3: Click Edit button
    await userManagementPage.editUser();

    // Step 4: Update user details
    const updatedUserData: Partial<UserData> = {
      userRole: 'ESS',
      status: 'Disabled',
      username: `updateduser${Date.now()}`
    };

    await userManagementPage.updateUserDetails(updatedUserData);

    // Step 5: Save changes
    await userManagementPage.saveUserChanges();

    // Step 6: Verify success message
    await expect(page.locator('.oxd-toast-container')).toBeVisible();
  });

  test('Manual Test Case 5: Validate Updated Details', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);
    const userManagementPage = new UserManagementPage(page);

    // Step 1: Login and navigate to User Management
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await adminPage.navigateToAdmin();
    await adminPage.navigateToUserManagement();

    // Step 2: Search for the updated user
    await userManagementPage.searchUser('updateduser');

    // Step 3: Verify user is found
    const isUserFound = await userManagementPage.isUserFound();
    expect(isUserFound).toBe(true);

    // Step 4: Verify updated details
    const userDetails = await userManagementPage.getUserDetails();
    expect(userDetails.length).toBeGreaterThan(0);
  });

  test('Manual Test Case 6: Delete the User', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);
    const userManagementPage = new UserManagementPage(page);

    // Step 1: Login and navigate to User Management
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await adminPage.navigateToAdmin();
    await adminPage.navigateToUserManagement();

    // Step 2: Search for the user to delete
    await userManagementPage.searchUser('updateduser');

    // Step 3: Verify user exists before deletion
    const isUserFoundBefore = await userManagementPage.isUserFound();
    expect(isUserFoundBefore).toBe(true);

    // Step 4: Delete the user
    await userManagementPage.deleteUser();

    // Step 5: Confirm deletion
    await userManagementPage.confirmDelete();

    // Step 6: Verify success message
    await expect(page.locator('.oxd-toast-container')).toBeVisible();

    // Step 7: Verify user is deleted
    await userManagementPage.searchUser('updateduser');
    const isUserFoundAfter = await userManagementPage.isUserFound();
    expect(isUserFoundAfter).toBe(false);
  });

  test('Manual Test Case 7: Test Invalid Login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Step 1: Navigate to login page
    await loginPage.goto();

    // Step 2: Attempt login with invalid credentials
    await loginPage.login('InvalidUser', 'InvalidPassword');

    // Step 3: Verify error message is displayed
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Invalid credentials');
  });

  test('Manual Test Case 8: Test Search with No Results', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);
    const userManagementPage = new UserManagementPage(page);

    // Step 1: Login and navigate to User Management
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await adminPage.navigateToAdmin();
    await adminPage.navigateToUserManagement();

    // Step 2: Search for non-existent user
    await userManagementPage.searchUser('nonexistentuser12345');

    // Step 3: Verify no results found
    const isUserFound = await userManagementPage.isUserFound();
    expect(isUserFound).toBe(false);

    // Step 4: Verify "No Records Found" message
    await expect(userManagementPage.noRecordsFound).toBeVisible();
  });

  test('Manual Test Case 9: Test Reset Search Functionality', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);
    const userManagementPage = new UserManagementPage(page);

    // Step 1: Login and navigate to User Management
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await adminPage.navigateToAdmin();
    await adminPage.navigateToUserManagement();

    // Step 2: Perform a search
    await userManagementPage.searchUser('testuser');

    // Step 3: Reset the search
    await userManagementPage.resetSearch();

    // Step 4: Verify search fields are cleared
    await expect(userManagementPage.searchUsernameInput).toHaveValue('');
  });

  test('Manual Test Case 10: Test User Role Change', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);
    const userManagementPage = new UserManagementPage(page);

    // Step 1: Login and navigate to User Management
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await adminPage.navigateToAdmin();
    await adminPage.navigateToUserManagement();

    // Step 2: Search for a user
    await userManagementPage.searchUser('testuser');

    // Step 3: Edit the user
    await userManagementPage.editUser();

    // Step 4: Change user role
    await userManagementPage.updateUserDetails({
      userRole: 'ESS'
    });

    // Step 5: Save changes
    await userManagementPage.saveUserChanges();

    // Step 6: Verify success message
    await expect(page.locator('.oxd-toast-container')).toBeVisible();
  });
});
