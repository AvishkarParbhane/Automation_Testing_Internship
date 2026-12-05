# SauceDemo Playwright Automation

End-to-end UI test automation framework for [SauceDemo](https://www.saucedemo.com/) built with [Playwright](https://playwright.dev/) and JavaScript, structured using an inheritance-based Page Object Model (POM).

## Project Structure

```text
SauceDemo/
├── .github/
│   └── workflows/
│       └── playwright.yml            # GitHub Actions CI workflow
├── screenshots/
│   └── sauceDemo.png                 # Full-page screenshot captured after test run
├── tests/
│   ├── BaseClass/
│   │   └── BaseClass.spec.js         # Base browser lifecycle & wait helpers
│   ├── PageObject/
│   │   └── PageObject.spec.js        # XPath locators extending BaseClass
│   ├── PageAction/
│   │   └── PageAction.spec.js        # Reusable UI action methods extending PageObject
│   ├── TestScript/
│   │   └── TestScript.spec.js        # SauceDemo end-to-end checkout test suite
│   ├── Screenshot.js                 # Global afterEach hook for full-page screenshots
│   └── example.spec.js               # Default Playwright sample tests
├── .gitignore
├── package.json
└── playwright.config.js              # Playwright configuration (browsers, video, trace, reporter)
```

## Architecture

The test suite follows a layered inheritance pattern:

1. **`BaseClass` (`tests/BaseClass/BaseClass.spec.js`)**: Holds the Playwright `page` and `expect` instances and provides base utilities (`launchbrowserandgotourl`, `waitforsometime`, `closebrowser`).
2. **`PageObject` (`tests/PageObject/PageObject.spec.js`)**: Extends `BaseClass` and centralizes XPath locators for login, cart, and checkout elements.
3. **`PageAction` (`tests/PageAction/PageAction.spec.js`)**: Extends `PageObject` and exposes action methods (entering credentials, clicking cart/checkout buttons, filling checkout details, finishing the order).
4. **`TestScript` (`tests/TestScript/TestScript.spec.js`)**: Instantiates `PageAction` to run the `sauceDemo` checkout flow and includes `tests/Screenshot.js` to capture `screenshots/<testTitle>.png` in `test.afterEach`.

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

`package.json` does not define custom npm scripts, so run tests directly with the Playwright CLI:

- **Run all tests across all configured browsers (`chromium`, `firefox`, `webkit`):**
  ```bash
  npx playwright test
  ```
- **Run only the SauceDemo test script:**
  ```bash
  npx playwright test tests/TestScript/TestScript.spec.js
  ```
- **Run on a single browser project (e.g., Chromium):**
  ```bash
  npx playwright test --project=chromium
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
- **Parallel Execution:** `fullyParallel: true` (uses `1` worker on CI)
- **Retries:** `2` retries on CI, `0` locally
- **Reporter:** `html` (outputs to `playwright-report/`)
- **Artifacts:** Video recording is enabled (`video: 'on'`), traces are collected on first retry (`trace: 'on-first-retry'`), and `tests/Screenshot.js` saves full-page PNG screenshots to `screenshots/`.
- **Browser Projects:** `chromium` (Desktop Chrome), `firefox` (Desktop Firefox), and `webkit` (Desktop Safari).

## CI/CD

GitHub Actions is configured in `.github/workflows/playwright.yml` to run on `push` and `pull_request` events targeting `main` and `master`. On each run, it installs dependencies (`npm ci`), installs Playwright browsers with system dependencies, executes `npx playwright test`, and uploads `playwright-report/` as a workflow artifact retained for 30 days.

## License

ISC
