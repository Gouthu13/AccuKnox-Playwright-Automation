export interface TestUser {
  userRole: string;
  employeeName: string;
  status: string;
  username: string;
  password: string;
  confirmPassword: string;
}

export const getTestUser = (): TestUser => {
  const timestamp = Date.now();
  return {
    userRole: 'Admin',
    employeeName: 'Odis Adalwin',
    status: 'Enabled',
    username: `testuser${timestamp}`,
    password: 'TestPassword123!',
    confirmPassword: 'TestPassword123!'
  };
};

export const getEssUser = (): TestUser => {
  const timestamp = Date.now();
  return {
    userRole: 'ESS',
    employeeName: 'Alice Duval',
    status: 'Enabled',
    username: `essuser${timestamp}`,
    password: 'TestPassword123!',
    confirmPassword: 'TestPassword123!'
  };
};

export const getUpdatedUser = (originalUsername: string): Partial<TestUser> => {
  return {
    userRole: 'ESS',
    status: 'Disabled',
    username: `updated${originalUsername}`
  };
};

export const CREDENTIALS = {
  ADMIN_USERNAME: 'Admin',
  ADMIN_PASSWORD: 'admin123'
};

export const SELECTORS = {
  LOGIN: {
    USERNAME: 'input[name="username"]',
    PASSWORD: 'input[name="password"]',
    LOGIN_BUTTON: 'button[type="submit"]',
    ERROR_MESSAGE: '.oxd-alert-content-text'
  },
  ADMIN: {
    ADMIN_MENU: 'a[href="/web/index.php/admin/viewAdminModule"]',
    USER_MANAGEMENT: 'li:has-text("User Management")',
    USERS_SUBMENU: 'a[href="/web/index.php/admin/viewSystemUsers"]',
    ADD_USER_BUTTON: 'button:has-text("Add")'
  },
  USER_MANAGEMENT: {
    USER_ROLE_DROPDOWN: 'div[role="listbox"]',
    EMPLOYEE_NAME_INPUT: 'input[placeholder="Type for hints..."]',
    STATUS_DROPDOWN: 'div[role="listbox"]',
    USERNAME_INPUT: 'input[autocomplete="off"]',
    PASSWORD_INPUT: 'input[type="password"]',
    SAVE_BUTTON: 'button[type="submit"]:has-text("Save")',
    SEARCH_BUTTON: 'button[type="submit"]:has-text("Search")',
    RESET_BUTTON: 'button[type="reset"]:has-text("Reset")',
    EDIT_BUTTON: 'button:has-text("Edit")',
    DELETE_BUTTON: 'button:has-text("Delete")',
    CONFIRM_DELETE: 'button:has-text("Yes, Delete")',
    NO_RECORDS: '.oxd-table-body .oxd-table-cell:has-text("No Records Found")',
    SUCCESS_MESSAGE: '.oxd-toast-container'
  }
};
