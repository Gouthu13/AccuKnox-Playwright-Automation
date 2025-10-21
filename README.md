# AccuKnox User Management Test Automation

This project contains comprehensive end-to-end test automation for OrangeHRM User Management functionality using Playwright with TypeScript.

## 🚀 Project Overview

This automation suite covers all major user management scenarios including:
- User login and authentication
- Adding new users
- Searching users by various criteria
- Editing user details
- Validating updates
- Deleting users

## 📋 Test Scenarios Covered

### 1. Login & Navigation (01-login.spec.ts)
- **TC01**: Navigate to Admin Module
- **TC02**: Login with Invalid Credentials

### 2. Add New User (02-add-user.spec.ts)
- **TC03**: Add a New User

### 3. Search User (03-search-user.spec.ts)
- **TC04**: Search the Newly Created User
- **TC05**: Search User by Employee Name
- **TC06**: Reset Search

### 4. Edit User Details (04-edit-user.spec.ts)
- **TC07**: Edit all possible User Details
- **TC08**: Edit User Role Only

### 5. Validate Updates (05-validate-updates.spec.ts)
- **TC09**: Validate Updated User Details
- **TC10**: Validate User Role Change
- **TC11**: Validate Status Change

### 6. Delete User (06-delete-user.spec.ts)
- **TC12**: Delete the User
- **TC13**: Delete Non-existent User

### 7. Complete E2E Flow (user-management-e2e.spec.ts)
- Complete user management workflow from creation to deletion

## 🛠️ Technology Stack

- **Playwright Version**: ^1.40.0
- **Language**: TypeScript
- **Test Framework**: Playwright Test
- **Architecture**: Page Object Model (POM)
- **Target Application**: OrangeHRM Demo (https://opensource-demo.orangehrmlive.com)

## 📁 Project Structure

```
AccuKnox-user-management-tests1/
├── tests/
│   ├── pages/                    # Page Object Model classes
│   │   ├── LoginPage.ts         # Login page interactions
│   │   ├── AdminPage.ts         # Admin navigation
│   │   └── UserManagementPage.ts # User management operations
│   ├── config/
│   │   └── test-config.ts       # Test configuration and constants
│   ├── utils/
│   │   ├── helpers.ts           # Utility functions
│   │   └── test-data.ts         # Test data generators
│   ├── 01-login.spec.ts         # Login test cases
│   ├── 02-add-user.spec.ts      # Add user test cases
│   ├── 03-search-user.spec.ts   # Search user test cases
│   ├── 04-edit-user.spec.ts     # Edit user test cases
│   ├── 05-validate-updates.spec.ts # Validation test cases
│   ├── 06-delete-user.spec.ts   # Delete user test cases
│   └── user-management-e2e.spec.ts # Complete E2E flow
├── playwright.config.ts          # Playwright configuration
├── package.json                  # Project dependencies
└── README.md                     # This file
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AccuKnox-user-management-tests1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Verify installation**
   ```bash
   npx playwright --version
   ```

## 🏃‍♂️ Running Tests

### Run All Tests
```bash
npm test
```

### Run Specific Test Suites
```bash
# Login tests
npm run test:login

# Add user tests
npm run test:add-user

# Search user tests
npm run test:search-user

# Edit user tests
npm run test:edit-user

# Validate updates tests
npm run test:validate

# Delete user tests
npm run test:delete-user

# Complete E2E flow
npm run test:e2e
```

### Run Tests in Different Browsers
```bash
# Chrome
npm run test:chrome

# Firefox
npm run test:firefox

# Safari
npm run test:safari
```

### Run Tests with UI Mode
```bash
npm run test:ui
```

### Run Tests in Headed Mode (Visible Browser)
```bash
npm run test:headed
```

### Debug Tests
```bash
npm run test:debug
```

### View Test Report
```bash
npm run test:report
```

## 🔧 Configuration

### Playwright Configuration (playwright.config.ts)
- **Base URL**: https://opensource-demo.orangehrmlive.com
- **Timeout**: 60 seconds per test
- **Retries**: 1 retry on failure (2 on CI)
- **Workers**: 1 (sequential execution)
- **Browsers**: Chrome, Firefox, Safari
- **Screenshots**: On failure only
- **Videos**: On failure only
- **Traces**: On first retry

### Test Data Configuration
- **Admin Credentials**: Admin / admin123
- **Test Users**: Generated with timestamps for uniqueness
- **Employee Names**: Pre-defined list of available employees
- **User Roles**: Admin, ESS
- **Status Options**: Enabled, Disabled

## 🏗️ Architecture Features

### Page Object Model Implementation
- **LoginPage**: Handles login functionality and error messages
- **AdminPage**: Manages navigation to admin modules
- **UserManagementPage**: Comprehensive user management operations

### Robust Selectors
- Uses meaningful selectors based on attributes and visible text
- Implements proper waits for element visibility and stability
- Handles dynamic content and autocomplete fields

### Error Handling
- Comprehensive error handling with retry mechanisms
- Proper wait strategies for network operations
- Graceful handling of missing elements

### Test Data Management
- Dynamic test data generation with timestamps
- Reusable test data factories
- Centralized configuration management

## 🎯 Key Features

### ✅ Requirements Compliance
- **Page Object Model**: ✅ Implemented with separate page classes
- **Separate Test Blocks**: ✅ Each test case in individual test blocks
- **Meaningful Selectors**: ✅ Uses data attributes and visible text
- **Proper Waits**: ✅ Implements visibility and stability checks
- **TypeScript**: ✅ Full TypeScript implementation
- **Comprehensive Coverage**: ✅ All user management scenarios covered

### 🔍 Advanced Features
- **Parallel Test Execution**: Configured for optimal performance
- **Cross-Browser Testing**: Chrome, Firefox, Safari support
- **Screenshot & Video Capture**: On test failures
- **Trace Viewer**: For debugging failed tests
- **HTML Reports**: Comprehensive test reporting
- **CI/CD Ready**: Configured for continuous integration

## 🐛 Troubleshooting

### Common Issues

1. **Element Not Found**
   - Ensure proper waits are implemented
   - Check selector specificity
   - Verify element visibility

2. **Test Timeouts**
   - Increase timeout values in configuration
   - Check network connectivity
   - Verify application responsiveness

3. **Browser Installation Issues**
   ```bash
   npx playwright install --force
   ```

4. **Permission Issues**
   - Ensure proper file permissions
   - Run with appropriate user privileges

## 📊 Test Reports

After running tests, you can view detailed reports:
- **HTML Report**: `playwright-report/index.html`
- **Screenshots**: Captured on test failures
- **Videos**: Recorded for failed test runs
- **Traces**: Available for debugging

## 🤝 Contributing

1. Follow the existing code structure and patterns
2. Add proper TypeScript types for all new interfaces
3. Include comprehensive error handling
4. Update test documentation as needed
5. Ensure all tests pass before submitting changes

## 📝 Notes

- Tests are designed to run against the OrangeHRM demo environment
- Test data includes dynamic timestamps to ensure uniqueness
- The automation handles various edge cases and error scenarios
- All tests include proper cleanup and validation steps

## 🔗 Links

- [Playwright Documentation](https://playwright.dev/)
- [OrangeHRM Demo](https://opensource-demo.orangehrmlive.com)
- [TypeScript Documentation](https://www.typescriptlang.org/)

---

**Last Updated**: December 2024  
**Playwright Version**: 1.40.0  
**Node.js Version**: 16+ (Recommended)
