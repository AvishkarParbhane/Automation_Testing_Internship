# SauceDemo Playwright Automation

An end-to-end UI test automation framework for [SauceDemo](https://www.saucedemo.com/) built with **Playwright** and **JavaScript**. It uses a layered, inheritance-based **Page Object Model (POM)** to separate browser utilities, element locators, page actions, and test scripts.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Framework Architecture](#framework-architecture)
- [Automated Test Flow](#automated-test-flow)
- [Getting Started](#getting-started)
- [Running Tests](#running-tests)
- [Playwright Configuration](#playwright-configuration)
- [CI/CD Pipeline](#cicd-pipeline)
- [License](#license)

---

## Tech Stack

| Component | Details |
| :--- | :--- |
| **Test Framework** | Playwright (`@playwright/test` `^1.65.1`) |
| **Language** | JavaScript (`commonjs` module type) |
| **Type Definitions** | `@types/node` (`^26.6.10`) |
| **Browsers** | Chromium, Firefox, WebKit |
| **CI/CD** | GitHub Actions |

---

## Project Structure

```text
SauceDemo/
├── .github/
│   └── workflows/
│       └── playwright.yml            # GitHub Actions workflow for automated CI test runs
├── screenshots/
│   └── sauceDemo.png                 # Full-page screenshot saved by Screenshot.js
├── tests/
│   ├── BaseClass/
│   │   └── BaseClass.spec.js         # Core browser navigation, wait, and close helpers
│   ├── PageObject/
│   │   └── PageObject.spec.js        # Centralized XPath locators (extends BaseClass)
│   ├── PageAction/
│   │   └── PageAction.spec.js        # User interaction methods (extends PageObject)
│   ├── TestScript/
│   │   └── TestScript.spec.js        # End-to-end SauceDemo checkout test
│   ├── Screenshot.js                 # Global afterEach hook to capture full-page screenshots
│   └── example.spec.js               # Default Playwright sample tests (playwright.dev)
├── .gitignore                        # Ignores node_modules, reports, and test artifacts
├── package.json                      # Project metadata and devDependencies
└── playwright.config.js              # Global Playwright test, browser, and artifact settings
```

---

## Framework Architecture

The project is organized into four distinct layers connected through class inheritance, plus a shared screenshot hook:

```text
BaseClass (tests/BaseClass/BaseClass.spec.js)
   └── PageObject (tests/PageObject/PageObject.spec.js)
          └── PageAction (tests/PageAction/PageAction.spec.js)
                 └── TestScript (tests/TestScript/TestScript.spec.js)
                        └── imports Screenshot.js (afterEach hook)
```

### Layer Breakdown

1. **Base Layer — `BaseClass` (`tests/BaseClass/BaseClass.spec.js`)**
   - Stores Playwright's `page` and `expect` references.
   - Provides common browser lifecycle helpers:
     - `launchbrowserandgotourl(url)` — navigates to the target URL.
     - `waitforsometime(time)` — pauses execution for a given duration in milliseconds.
     - `closebrowser()` — closes the active page.

2. **Locator Layer — `PageObject` (`tests/PageObject/PageObject.spec.js`)**
   - Extends `BaseClass` and defines XPath locators as class properties:
     - **Login:** `username`, `password`, `loginbutton`
     - **Inventory & Cart:** `addtocartbutton`, `carticonbutton`
     - **Checkout:** `checkoutbutton`, `firstname`, `lastname`, `postalcode`, `continuebutton`, `finishbutton`, `backhomebutton`

3. **Action Layer — `PageAction` (`tests/PageAction/PageAction.spec.js`)**
   - Extends `PageObject` and wraps locator interactions into readable methods:
     - `enterusername(username)`, `enterpassword(password)`, `clickloginbutton()`
     - `clickaddtocartbutton()`, `clickcarticonbutton()`, `clickcheckoutbutton()`
     - `enterfirstname(firstname)`, `enterlastname(lastname)`, `enterpostalcode(postalcode)`
     - `clickcontinuebutton()`, `clickfinishbutton()`, `clickbackhomebutton()`

4. **Test Layer — `TestScript` (`tests/TestScript/TestScript.spec.js`)**
   - Imports `PageAction` and `Screenshot.js`.
   - Instantiates `PageAction` inside the `sauceDemo` test block to execute the end-to-end scenario cleanly without raw locators in the test file.

5. **Reporting Hook — `Screenshot.js` (`tests/Screenshot.js`)**
   - Registers a `test.afterEach` hook that captures a full-page PNG screenshot after every test and saves it as `screenshots/<testTitle>.png`.

---

## Automated Test Flow

When running `tests/TestScript/TestScript.spec.js`, the `sauceDemo` test performs the following sequence:

1. **Navigate & Login:** Opens `https://www.saucedemo.com/`, enters `standard_user` and `secret_sauce`, and clicks the login button.
2. **Open Cart & Checkout:** Navigates to the shopping cart and clicks **Checkout**.
3. **Enter Checkout Info:** Fills in first name (`avishkar`), last name (`parbhane`), and postal code (`412211`), then clicks **Continue**.
4. **Complete Order:** Clicks **Finish** and returns to the products page via **Back Home**.
5. **Capture Screenshot:** After the test completes, `Screenshot.js` saves a full-page screenshot to `screenshots/sauceDemo.png`.

> **Note:** `tests/example.spec.js` contains Playwright's starter tests targeting `https://playwright.dev/`.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- **npm** (bundled with Node.js)

### Installation

1. **Install project dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

---

## Running Tests

Since `package.json` does not define custom `scripts`, run tests directly with the Playwright CLI:

| Goal | Command |
| :--- | :--- |
| Run all tests across all browsers | `npx playwright test` |
| Run only the SauceDemo test script | `npx playwright test tests/TestScript/TestScript.spec.js` |
| Run on a specific browser (`chromium`, `firefox`, or `webkit`) | `npx playwright test --project=chromium` |
| Run tests in headed (visible browser) mode | `npx playwright test --headed` |
| View the HTML test report | `npx playwright show-report` |

---

## Playwright Configuration

Key settings configured in `playwright.config.js`:

| Setting | Value | Behavior |
| :--- | :--- | :--- |
| `testDir` | `./tests` | Discovers all test files inside `tests/` |
| `fullyParallel` | `true` | Runs tests in parallel |
| `forbidOnly` | `!!process.env.CI` | Fails CI builds if `test.only` is left in code |
| `retries` | `2` (CI) / `0` (local) | Retries failed tests automatically in CI |
| `workers` | `1` (CI) / default (local) | Limits CI execution to 1 worker |
| `reporter` | `'html'` | Generates an HTML report in `playwright-report/` |
| `video` | `'on'` | Records video for every test run |
| `trace` | `'on-first-retry'` | Captures Playwright traces on the first retry |
| `projects` | `chromium`, `firefox`, `webkit` | Runs against Desktop Chrome, Firefox, and Safari |

---

## CI/CD Pipeline

The GitHub Actions workflow in `.github/workflows/playwright.yml` automates test execution on every `push` and `pull_request` to `main` or `master`:

1. Checks out the repository (`actions/checkout@v4`).
2. Sets up Node.js LTS (`actions/setup-node@v4`).
3. Installs dependencies cleanly (`npm ci`).
4. Installs Playwright browsers and OS dependencies (`npx playwright install --with-deps`).
5. Runs the test suite (`npx playwright test`).
6. Uploads the `playwright-report/` folder as a build artifact (retained for **30 days**, even if tests fail).

---

## License

This project is licensed under the **ISC** License (see `package.json`).
