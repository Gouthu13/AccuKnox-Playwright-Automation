import { Page, Locator } from '@playwright/test';

export class AdminPage {
  readonly page: Page;
  readonly adminMenu: Locator;
  readonly userManagementMenu: Locator;
  readonly usersSubMenu: Locator;
  readonly addUserButton: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.adminMenu = page.locator('a[href="/web/index.php/admin/viewAdminModule"]');
    this.userManagementMenu = page.locator('li:has-text("User Management")');
    this.usersSubMenu = page.locator('menuitem:has-text("Users")');
    this.addUserButton = page.locator('button:has-text("Add")');
    this.searchButton = page.locator('button[type="submit"]:has-text("Search")');
    this.resetButton = page.locator('button[type="reset"]:has-text("Reset")');
  }

  async navigateToAdmin() {
    await this.adminMenu.click();
    await this.page.waitForLoadState('networkidle');
  }

  async navigateToUserManagement() {
    // Check if we're already on the User Management page
    const currentUrl = this.page.url();
    if (currentUrl.includes('viewSystemUsers')) {
      return; // Already on the page
    }
    
    // Wait for the User Management menu to be visible
    await this.userManagementMenu.waitFor({ state: 'visible' });
    await this.userManagementMenu.click();
    
    // Wait for the dropdown to appear
    await this.page.waitForTimeout(1000);
    
    // Click the Users submenu
    await this.usersSubMenu.click();
    
    await this.page.waitForLoadState('networkidle');
  }

  async clickAddUser() {
    await this.addUserButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async clickSearch() {
    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async clickReset() {
    await this.resetButton.click();
    await this.page.waitForLoadState('networkidle');
  }
}
