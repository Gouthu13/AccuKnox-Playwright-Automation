export const TEST_CONFIG = {
  BASE_URL: 'https://opensource-demo.orangehrmlive.com',
  CREDENTIALS: {
    ADMIN_USERNAME: 'Admin',
    ADMIN_PASSWORD: 'admin123'
  },
  TIMEOUTS: {
    DEFAULT: 10000,
    LONG: 30000,
    SHORT: 5000
  },
  TEST_DATA: {
    EMPLOYEES: [
      'Odis Adalwin',
      'Alice Duval',
      'John Smith',
      'Jane Doe'
    ],
    USER_ROLES: [
      'Admin',
      'ESS'
    ],
    STATUSES: [
      'Enabled',
      'Disabled'
    ]
  },
  SELECTORS: {
    LOGIN: {
      USERNAME: 'input[name="username"]',
      PASSWORD: 'input[name="password"]',
      LOGIN_BUTTON: 'button[type="submit"]',
      ERROR_MESSAGE: '.oxd-alert-content-text'
    },
    NAVIGATION: {
      ADMIN_MENU: 'a[href="/web/index.php/admin/viewAdminModule"]',
      USER_MANAGEMENT: 'li:has-text("User Management")',
      USERS_SUBMENU: 'a[href="/web/index.php/admin/viewSystemUsers"]'
    },
    USER_MANAGEMENT: {
      ADD_BUTTON: 'button:has-text("Add")',
      SEARCH_BUTTON: 'button[type="submit"]:has-text("Search")',
      RESET_BUTTON: 'button[type="reset"]:has-text("Reset")',
      EDIT_BUTTON: 'button:has-text("Edit")',
      DELETE_BUTTON: 'button:has-text("Delete")',
      SAVE_BUTTON: 'button[type="submit"]:has-text("Save")',
      CANCEL_BUTTON: 'button[type="button"]:has-text("Cancel")',
      CONFIRM_DELETE: 'button:has-text("Yes, Delete")'
    },
    FORMS: {
      USER_ROLE_DROPDOWN: 'div[role="listbox"]',
      EMPLOYEE_NAME_INPUT: 'input[placeholder="Type for hints..."]',
      STATUS_DROPDOWN: 'div[role="listbox"]',
      USERNAME_INPUT: 'input[autocomplete="off"]',
      PASSWORD_INPUT: 'input[type="password"]',
      SEARCH_USERNAME_INPUT: 'input[autocomplete="off"]'
    },
    RESULTS: {
      SEARCH_RESULTS: '.oxd-table-body',
      NO_RECORDS: '.oxd-table-body .oxd-table-cell:has-text("No Records Found")',
      SUCCESS_MESSAGE: '.oxd-toast-container',
      ERROR_MESSAGE: '.oxd-alert-content-text'
    }
  }
};

export const ENVIRONMENTS = {
  DEVELOPMENT: {
    BASE_URL: 'https://opensource-demo.orangehrmlive.com',
    HEADLESS: false,
    SLOW_MO: 1000
  },
  STAGING: {
    BASE_URL: 'https://opensource-demo.orangehrmlive.com',
    HEADLESS: true,
    SLOW_MO: 0
  },
  PRODUCTION: {
    BASE_URL: 'https://opensource-demo.orangehrmlive.com',
    HEADLESS: true,
    SLOW_MO: 0
  }
};

export const BROWSER_CONFIG = {
  CHROME: {
    headless: false,
    slowMo: 1000,
    viewport: { width: 1280, height: 720 }
  },
  FIREFOX: {
    headless: false,
    slowMo: 1000,
    viewport: { width: 1280, height: 720 }
  },
  SAFARI: {
    headless: false,
    slowMo: 1000,
    viewport: { width: 1280, height: 720 }
  }
};
