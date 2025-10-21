import { Page, Locator } from '@playwright/test';

export interface UserData {
  userRole: string;
  employeeName: string;
  status: string;
  username: string;
  password: string;
  confirmPassword: string;
}

export class UserManagementPage {
  readonly page: Page;
  
  // Add User Form Elements
  readonly userRoleDropdown: Locator;
  readonly employeeNameInput: Locator;
  readonly statusDropdown: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;

  // Search Form Elements
  readonly searchUserRoleDropdown: Locator;
  readonly searchEmployeeNameInput: Locator;
  readonly searchStatusDropdown: Locator;
  readonly searchUsernameInput: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;

  // Search Results
  readonly searchResults: Locator;
  readonly editButton: Locator;
  readonly deleteButton: Locator;
  readonly noRecordsFound: Locator;

  // Edit User Form Elements
  readonly editSaveButton: Locator;
  readonly editCancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Add User Form - More specific selectors
    this.userRoleDropdown = page.locator('.oxd-form-row').first().locator('div[role="listbox"]');
    this.employeeNameInput = page.locator('input[placeholder="Type for hints..."]');
    this.statusDropdown = page.locator('.oxd-form-row').nth(2).locator('div[role="listbox"]');
    this.usernameInput = page.locator('input[autocomplete="off"]').first();
    this.passwordInput = page.locator('input[type="password"]').first();
    this.confirmPasswordInput = page.locator('input[type="password"]').nth(1);
    this.saveButton = page.locator('button[type="submit"]:has-text("Save")');
    this.cancelButton = page.locator('button[type="button"]:has-text("Cancel")');

    // Search Form
    this.searchUserRoleDropdown = page.locator('div[role="listbox"]').first();
    this.searchEmployeeNameInput = page.locator('input[placeholder="Type for hints..."]');
    this.searchStatusDropdown = page.locator('div[role="listbox"]').nth(1);
    this.searchUsernameInput = page.locator('input[autocomplete="off"]');
    this.searchButton = page.locator('button[type="submit"]:has-text("Search")');
    this.resetButton = page.locator('button[type="reset"]:has-text("Reset")');

    // Search Results
    this.searchResults = page.locator('.oxd-table-body');
    this.editButton = page.locator('button:has-text("Edit")').first();
    this.deleteButton = page.locator('button:has-text("Delete")').first();
    this.noRecordsFound = page.locator('.oxd-table-body .oxd-table-cell:has-text("No Records Found")');

    // Edit Form
    this.editSaveButton = page.locator('button[type="submit"]:has-text("Save")');
    this.editCancelButton = page.locator('button[type="button"]:has-text("Cancel")');
  }

  async fillAddUserForm(userData: UserData) {
    console.log('Starting to fill form...');
    
    // Wait for the Add User form to be visible
    await this.page.waitForSelector('h6:has-text("Add User")', { timeout: 10000 });
    console.log('Add User form is visible');
    
    // Wait a bit more for all elements to load
    await this.page.waitForTimeout(2000);
    
    // Fill User Role - Use keyboard navigation
    console.log('Filling User Role...');
    await this.page.locator('.oxd-select-wrapper').first().click();
    await this.page.waitForTimeout(1000);
    await this.page.keyboard.press('ArrowDown');
    await this.page.waitForTimeout(500);
    await this.page.keyboard.press('Enter');
    console.log('User Role filled');

    // Fill Employee Name - Try multiple approaches
    console.log('Filling Employee Name...');
    const employeeInput = this.page.locator('input[placeholder="Type for hints..."]');
    
    // Try different employee names that might exist
    const employeeNames = ['Alice Duval', 'Marta Barros', 'John Smith', 'Jane Doe'];
    let employeeSelected = false;
    
    for (const name of employeeNames) {
      try {
        await employeeInput.clear();
        await employeeInput.fill(name);
        await this.page.waitForTimeout(2000);
        
        // Check if autocomplete suggestion appears
        const suggestion = this.page.locator(`div[role="option"]:has-text("${name}")`);
        if (await suggestion.isVisible()) {
          await suggestion.first().click();
          employeeSelected = true;
          console.log(`Employee ${name} selected`);
          break;
        }
      } catch (error) {
        console.log(`Employee ${name} not found, trying next...`);
        continue;
      }
    }
    
    if (!employeeSelected) {
      console.log('No valid employee found, using first available option');
      // Try to select the first available option
      await this.page.waitForTimeout(1000);
      await this.page.locator('div[role="option"]').first().click();
    }
    
    console.log('Employee Name filled');

    // Fill Status - Use keyboard navigation
    console.log('Filling Status...');
    await this.page.locator('.oxd-select-wrapper').nth(1).click();
    await this.page.waitForTimeout(1000);
    // Use keyboard to select first option (Enabled)
    await this.page.keyboard.press('ArrowDown');
    await this.page.waitForTimeout(500);
    await this.page.keyboard.press('Enter');
    console.log('Status filled');

    // Fill Username
    console.log('Filling Username...');
    const usernameInput = this.page.locator('input[autocomplete="off"]');
    await usernameInput.waitFor({ state: 'visible' });
    await usernameInput.fill(userData.username);
    console.log('Username filled');

    // Fill Password - Use more specific selector
    console.log('Filling Password...');
    const passwordInput = this.page.locator('input[type="password"]').first();
    await passwordInput.waitFor({ state: 'visible', timeout: 10000 });
    await passwordInput.clear();
    await passwordInput.fill(userData.password);
    console.log('Password filled');

    // Fill Confirm Password - Use more specific selector
    console.log('Filling Confirm Password...');
    const confirmPasswordInput = this.page.locator('input[type="password"]').nth(1);
    await confirmPasswordInput.waitFor({ state: 'visible', timeout: 10000 });
    await confirmPasswordInput.clear();
    await confirmPasswordInput.fill(userData.confirmPassword);
    console.log('Confirm Password filled');
    
    console.log('Form filling completed!');
  }

  async saveUser() {
    await this.saveButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async searchUser(username: string) {
    await this.searchUsernameInput.fill(username);
    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async searchUserByEmployeeName(employeeName: string) {
    await this.searchEmployeeNameInput.fill(employeeName);
    await this.page.waitForTimeout(1000);
    await this.page.locator(`div[role="option"]:has-text("${employeeName}")`).first().click();
    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async resetSearch() {
    await this.resetButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async isUserFound(): Promise<boolean> {
    try {
      await this.noRecordsFound.waitFor({ state: 'visible', timeout: 5000 });
      return false;
    } catch {
      return true;
    }
  }

  async getSearchResultsCount(): Promise<number> {
    const rows = await this.page.locator('.oxd-table-body .oxd-table-row').count();
    return rows;
  }

  async editUser() {
    await this.editButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async updateUserDetails(userData: Partial<UserData>) {
    if (userData.userRole) {
      await this.userRoleDropdown.click();
      await this.page.locator(`div[role="option"]:has-text("${userData.userRole}")`).click();
    }

    if (userData.status) {
      await this.statusDropdown.click();
      await this.page.locator(`div[role="option"]:has-text("${userData.status}")`).click();
    }

    if (userData.username) {
      await this.usernameInput.clear();
      await this.usernameInput.fill(userData.username);
    }
  }

  async saveUserChanges() {
    await this.editSaveButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async deleteUser() {
    await this.deleteButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async confirmDelete() {
    await this.page.locator('button:has-text("Yes, Delete")').click();
    await this.page.waitForLoadState('networkidle');
  }

  async getUserDetails(): Promise<string[]> {
    const cells = await this.page.locator('.oxd-table-body .oxd-table-row').first().locator('.oxd-table-cell').all();
    const details: string[] = [];
    for (const cell of cells) {
      const text = await cell.textContent();
      if (text) details.push(text.trim());
    }
    return details;
  }
}
