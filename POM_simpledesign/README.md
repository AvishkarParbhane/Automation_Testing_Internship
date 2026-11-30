# OrangeHRM Playwright Automation (`POM_simpledesign`)

End-to-end UI test automation framework for [OrangeHRM Demo](https://opensource-demo.orangehrmlive.com/web/index.php/auth/login) built with [Playwright](https://playwright.dev/) and JavaScript, structured using an inheritance-based Page Object Model (POM).

## Project Structure

```text
POM_simpledesign/
├── .github/
│   └── workflows/
│       └── playwright.yml                   # GitHub Actions CI workflow
├── tests/
│   ├── BaseLibrary/
│   │   └── BaseClass.spec.js                # Base browser lifecycle, spinner/field, and wait helpers
│   ├── PageObjects/
│   │   ├── LoginPageObjects.spec.js         # Locators for the OrangeHRM login page
│   │   ├── AdminPageObjects.spec.js         # Locators for Admin tab & user role search
│   │   ├── AdminPageStatusObject.spec.js    # Locators for Admin status filter, add, search & delete user
│   │   └── MyinfopageObject.spec.js         # Locators for My Info personal details & field validation
│   ├── PageActions/
│   │   ├── LoginPageActions.spec.js         # Login actions extending LoginPage
│   │   ├── AdminPageActions.spec.js         # Admin role search actions extending AdminPage
│   │   ├── AdminPageStatusAction.spec.js    # Admin status search & user CRUD actions extending AdminPageStatus
│   │   └── MyinfoPageaction.spec.js         # My Info required-field validation & save actions extending MyinfopageObject
│   └── TestScripts/
│       ├── LoginTestScript.spec.js          # Valid login test
│       ├── AdminTestScript.spec.js          # Admin user role search test
│       ├── AdminPageStatusScript.spec.js    # Admin enabled status search & user create/delete test
│       └── MyinfoPageScript.spec.js         # My Info required-field validation & personal details update test
├── .gitignore
├── package.json
└── playwright.config.js                     # Playwright configuration (browser, timeout, workers, reporter)
```

## Architecture

The framework follows a four-layer inheritance pattern:

1. **`BaseLibrary` (`tests/BaseLibrary/BaseClass.spec.js`)**: Defines `BaseClass`, which wraps the Playwright `page` instance and provides shared utilities (`launchbrowserandgotourl`, `isFieldFilled`, `waitForSeconds`, `closebrowser`).
2. **`PageObjects` (`tests/PageObjects/*.spec.js`)**: Page object classes (`LoginPage`, `AdminPage`, `AdminPageStatus`, `MyinfopageObject`) extend `BaseClass` and centralize locators for their respective OrangeHRM modules.
3. **`PageActions` (`tests/PageActions/*.spec.js`)**: Action classes (`LoginAction`, `AdminAction`, `AdminStatusAction`, `MyInfoAction`) extend their corresponding page object class and expose reusable user flows, waits, and field-level validations.
4. **`TestScripts` (`tests/TestScripts/*.spec.js`)**: Playwright test suites that instantiate the action classes to execute end-to-end scenarios and assert expected outcomes.

## Test Scenarios

- **Login (`tests/TestScripts/LoginTestScript.spec.js`)**: Launches the OrangeHRM login page, signs in with demo credentials, and verifies redirection to `/dashboard/`.
- **Admin Role Search (`tests/TestScripts/AdminTestScript.spec.js`)**: Navigates to the **Admin** module, filters system users by **User Role: Admin**, executes the search, and verifies the `Records Found` count.
- **Admin Status Search & User Lifecycle (`tests/TestScripts/AdminPageStatusScript.spec.js`)**: Filters users by **Status: Enabled**, creates a new Admin user with a randomized username, searches for the created user, deletes the user, and verifies the `Success` toast notification.
- **My Info Personal Details (`tests/TestScripts/MyinfoPageScript.spec.js`)**: Opens **My Info > Personal Details**, clears required fields (`First Name` and `Last Name`) to verify the `Required` validation messages, populates updated details, saves, and verifies the `Success` toast notification.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (included with Node.js)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

`package.json` does not define custom npm scripts, so run tests directly with the Playwright CLI from inside `POM_simpledesign/`:

- **Run all tests:**
  ```bash
  npx playwright test
  ```
- **Run all test scripts in `TestScripts/`:**
  ```bash
  npx playwright test tests/TestScripts
  ```
- **Run a specific test script (e.g., Login):**
  ```bash
  npx playwright test tests/TestScripts/LoginTestScript.spec.js
  ```
- **Run in headed mode:**
  ```bash
  npx playwright test --headed
  ```
- **Open the HTML test report:**
  ```bash
  npx playwright show-report
  ```

## Configuration Highlights (`playwright.config.js`)

- **Test Directory:** `./tests`
- **Timeout:** `90000` ms per test (accommodates slower responses from the public OrangeHRM demo host)
- **Parallel Execution & Workers:** `fullyParallel: true` with `workers: 1` (single worker prevents the public demo host from resetting concurrent browser sessions)
- **Retries:** `2` retries on CI, `0` locally
- **Reporter:** `html` (outputs to `playwright-report/`)
- **Artifacts:** Traces are collected on first retry (`trace: 'on-first-retry'`).
- **Browser Projects:** `chromium` (`Desktop Chrome`) is enabled; additional browsers and mobile viewports are available as commented entries in `playwright.config.js`.

## CI/CD

GitHub Actions is configured in `.github/workflows/playwright.yml` to run on `push` and `pull_request` events targeting `main` and `master`. Each workflow run installs dependencies (`npm ci`), installs Playwright browsers with system dependencies (`npx playwright install --with-deps`), runs `npx playwright test`, and uploads `playwright-report/` as an artifact retained for 30 days.

## License

ISC
