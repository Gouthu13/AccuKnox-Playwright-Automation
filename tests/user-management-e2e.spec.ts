import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { AdminPage } from './pages/AdminPage';
import { UserManagementPage, UserData } from './pages/UserManagementPage';

test.describe('OrangeHRM User Management E2E Flow', () => {
  let testUserData: UserData;
  let createdUsername: string;

  test.beforeAll(async () => {
    // Initialize test data
    const timestamp = Date.now();
    createdUsername = `testuser${timestamp}`;
    
    testUserData = {
      userRole: 'Admin',
      employeeName: 'Odis Adalwin',
      status: 'Enabled',
      username: createdUsername,
      password: 'TestPassword123!',
      confirmPassword: 'TestPassword123!'
    };
  });

  test('Complete User Management E2E Flow', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);
    const userManagementPage = new UserManagementPage(page);

    // Step 1: Login to the application
    console.log('Step 1: Logging in to OrangeHRM...');
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await expect(page).toHaveURL(/.*dashboard/);
    console.log('✓ Login successful');

    // Step 2: Navigate to Admin Module
    console.log('Step 2: Navigating to Admin module...');
    await adminPage.navigateToAdmin();
    await expect(page).toHaveURL(/.*admin/);
    console.log('✓ Admin module accessed');

    // Step 3: Navigate to User Management
    console.log('Step 3: Navigating to User Management...');
    await adminPage.navigateToUserManagement();
    await expect(page).toHaveURL(/.*viewSystemUsers/);
    console.log('✓ User Management section accessed');

    // Step 4: Add a New User
    console.log('Step 4: Adding a new user...');
    await adminPage.clickAddUser();
    await userManagementPage.fillAddUserForm(testUserData);
    await userManagementPage.saveUser();
    await expect(page.locator('.oxd-toast-container')).toBeVisible();
    console.log('✓ New user created successfully');

    // Step 5: Search the Newly Created User
    console.log('Step 5: Searching for the created user...');
    await userManagementPage.searchUser(createdUsername);
    const isUserFound = await userManagementPage.isUserFound();
    expect(isUserFound).toBe(true);
    console.log('✓ User found in search results');

    // Step 6: Edit User Details
    console.log('Step 6: Editing user details...');
    await userManagementPage.editUser();
    
    const updatedUserData: Partial<UserData> = {
      userRole: 'ESS',
      status: 'Disabled',
      username: `updated${createdUsername}`
    };
    
    await userManagementPage.updateUserDetails(updatedUserData);
    await userManagementPage.saveUserChanges();
    await expect(page.locator('.oxd-toast-container')).toBeVisible();
    console.log('✓ User details updated successfully');

    // Step 7: Validate Updated Details
    console.log('Step 7: Validating updated user details...');
    await userManagementPage.searchUser(`updated${createdUsername}`);
    const isUpdatedUserFound = await userManagementPage.isUserFound();
    expect(isUpdatedUserFound).toBe(true);
    
    const userDetails = await userManagementPage.getUserDetails();
    expect(userDetails.length).toBeGreaterThan(0);
    console.log('✓ Updated user details validated');

    // Step 8: Delete the User
    console.log('Step 8: Deleting the user...');
    await userManagementPage.deleteUser();
    await userManagementPage.confirmDelete();
    await expect(page.locator('.oxd-toast-container')).toBeVisible();
    console.log('✓ User deleted successfully');

    // Step 9: Verify User is Deleted
    console.log('Step 9: Verifying user deletion...');
    await userManagementPage.searchUser(`updated${createdUsername}`);
    const isUserFoundAfterDeletion = await userManagementPage.isUserFound();
    expect(isUserFoundAfterDeletion).toBe(false);
    console.log('✓ User deletion verified - user no longer exists');

    console.log('🎉 Complete User Management E2E Flow executed successfully!');
  });

  test('User Management - Individual Test Cases', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);
    const userManagementPage = new UserManagementPage(page);

    // Login
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await expect(page).toHaveURL(/.*dashboard/);

    // Navigate to User Management
    await adminPage.navigateToAdmin();
    await adminPage.navigateToUserManagement();

    // Test Case 1: Add User with different role
    console.log('Test Case 1: Adding user with ESS role...');
    await adminPage.clickAddUser();
    
    const essUserData: UserData = {
      userRole: 'ESS',
      employeeName: 'Alice Duval',
      status: 'Enabled',
      username: `essuser${Date.now()}`,
      password: 'TestPassword123!',
      confirmPassword: 'TestPassword123!'
    };
    
    await userManagementPage.fillAddUserForm(essUserData);
    await userManagementPage.saveUser();
    await expect(page.locator('.oxd-toast-container')).toBeVisible();
    console.log('✓ ESS user created');

    // Test Case 2: Search by Employee Name
    console.log('Test Case 2: Searching by employee name...');
    await userManagementPage.searchUserByEmployeeName('Alice Duval');
    const isEssUserFound = await userManagementPage.isUserFound();
    expect(isEssUserFound).toBe(true);
    console.log('✓ User found by employee name');

    // Test Case 3: Reset Search
    console.log('Test Case 3: Testing reset search...');
    await userManagementPage.resetSearch();
    await expect(userManagementPage.searchUsernameInput).toHaveValue('');
    console.log('✓ Search reset successfully');

    // Test Case 4: Edit User Status
    console.log('Test Case 4: Editing user status...');
    await userManagementPage.searchUser(essUserData.username);
    await userManagementPage.editUser();
    
    await userManagementPage.updateUserDetails({
      status: 'Disabled'
    });
    
    await userManagementPage.saveUserChanges();
    await expect(page.locator('.oxd-toast-container')).toBeVisible();
    console.log('✓ User status updated');

    // Test Case 5: Delete User
    console.log('Test Case 5: Deleting user...');
    await userManagementPage.deleteUser();
    await userManagementPage.confirmDelete();
    await expect(page.locator('.oxd-toast-container')).toBeVisible();
    console.log('✓ User deleted successfully');

    console.log('🎉 All individual test cases completed successfully!');
  });
});
