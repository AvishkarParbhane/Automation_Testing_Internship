# DemoQA Playwright Automation (`DemoqaSamplePOM`)

End-to-end UI test automation framework for [DemoQA](https://demoqa.com/) built with [Playwright](https://playwright.dev/) and JavaScript, structured using an inheritance-based Page Object Model (POM).

## Project Structure

```text
DemoqaSamplePOM/
├── .github/
│   └── workflows/                      # Workflows directory (currently empty)
├── playwright-report/                  # Generated Playwright HTML test report (index.html)
├── test-results/                       # Playwright test run metadata (.last-run.json)
├── tests/
│   ├── BaseLibrary/
│   │   └── BaseClass.spec.js           # Base browser lifecycle & wait helpers
│   ├── PageObject/
│   │   └── PageObject.spec.js          # XPath locators extending BaseClass
│   ├── PageAction/
│   │   └── PageAction.spec.js          # Reusable UI action methods extending PageObject
│   └── TestScript/
│       └── TestScript.spec.js          # DemoQA Elements end-to-end test suite
├── package-lock.json
├── package.json
└── README.md
```

## Architecture

The test suite follows a four-layer inheritance pattern:

1. **`BaseClass` (`tests/BaseLibrary/BaseClass.spec.js`)**: Stores the Playwright `page` and `expect` references and provides base utilities (`launchbrowseandgotourl`, `waitforsometime`, `closebrowser`).
2. **`PageObject` (`tests/PageObject/PageObject.spec.js`)**: Extends `BaseClass` and centralizes XPath locators for DemoQA **Elements** components (Text Box, Check Box, Radio Button, and Web Tables).
3. **`PageAction` (`tests/PageAction/PageAction.spec.js`)**: Extends `PageObject` and exposes action methods for clicking navigation items, filling form inputs, toggling checkboxes/radio buttons, and submitting Web Table records.
4. **`TestScript` (`tests/TestScript/TestScript.spec.js`)**: Instantiates `PageAction` to execute the `Demoqademo` end-to-end test scenario on `https://demoqa.com/`.

## Test Scenarios Covered

In `tests/TestScript/TestScript.spec.js` (`Demoqademo`):

1. **Navigation**: Opens `https://demoqa.com/` and navigates to the **Elements** section.
2. **Text Box**: Opens **Text Box**, enters Full Name, Email, Current Address, and Permanent Address, and clicks **Submit**.
3. **Check Box**: Opens **Check Box**, expands the Home tree node, and selects **Home**.
4. **Radio Button**: Opens **Radio Button** and selects **Yes**.
5. **Web Tables**: Opens **Web Tables**, clicks **Add**, fills in First Name, Last Name, Email, Age, Salary, and Department, and submits the new record.

## Prerequisites

- [Node.js](https://nodejs.org/) (`>=20`, required by `@playwright/test` `1.65.1`)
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

`package.json` currently leaves `"scripts.test"` as the default npm placeholder, so run tests directly with the Playwright CLI from inside `DemoqaSamplePOM/`:

- **Run all tests:**
  ```bash
  npx playwright test
  ```
- **Run only the DemoQA test script:**
  ```bash
  npx playwright test tests/TestScript/TestScript.spec.js
  ```
- **Run in headed mode:**
  ```bash
  npx playwright test --headed
  ```
- **Open the HTML test report:**
  ```bash
  npx playwright show-report
  ```

## Notes

- No custom `playwright.config.js` or `.gitignore` is currently present in `DemoqaSamplePOM/`, so Playwright uses its default test configuration when invoked via the CLI.
- `.github/workflows/` is currently empty (no CI workflow file configured yet).

## License

ISC
