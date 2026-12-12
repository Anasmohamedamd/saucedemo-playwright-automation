# SauceDemo Test Automation Framework

![Playwright Tests](https://github.com/Anasmohamedamd/saucedemo-playwright-automation/actions/workflows/playwright.yml/badge.svg)

End-to-end UI test automation for the [SauceDemo](https://www.saucedemo.com) e-commerce demo site, built with **Playwright** and **TypeScript** using the **Page Object Model**.

The suite automates **50 test cases** across the full shopping flow, from login to order confirmation.

## Tech Stack

- [Playwright Test](https://playwright.dev/) for browser automation and the test runner
- TypeScript
- Node.js
- Page Object Model with custom fixtures
- GitHub Actions for CI
- Playwright HTML reporter

## Test Coverage

| Module | Test Case IDs | Count |
|---|---|---|
| Login | TC001 - TC010 | 10 |
| Products List | TC011 - TC017 | 7 |
| Sorting | TC018 - TC022 | 5 |
| Product Details | TC023 - TC027 | 5 |
| Cart | TC028 - TC033 | 6 |
| Checkout Information | TC034 - TC038 | 5 |
| Checkout Overview | TC039 - TC045 | 7 |
| Order Confirmation | TC046 - TC050 | 5 |
| **Total** | | **50** |

Each automated test is named after its test case ID (for example `TC035 - Continue checkout with valid customer details`), so every script traces back to the manual test case sheet.

## Key Features

- **Page Object Model:** locators and page actions live in page classes, and tests contain only the scenario logic.
- **Custom fixtures:** shared setup (page objects, `reachOverview`, `completeOrder`) is written once and reused across specs.
- **Reusable authentication:** the user logs in once in a setup project and the session is saved with `storageState`, so the other tests start already logged in.
- **No hardcoded test data:** users, products, customer details, routes and expected messages are kept in `test-data/`.
- **Stable waiting:** web-first assertions with auto-retry. There are no fixed `waitForTimeout` sleeps.
- **CI pipeline:** the suite runs automatically on every push, and the report is saved as a build artifact.
- **Traceable reports:** an HTML report with traces captured on retry.

## Project Structure

```
├── .github/
│   └── workflows/
│       └── playwright.yml       # Runs the suite on every push and uploads the report
├── docs/
│   ├── report.png
│   └── SauceDemo_Test_Cases.xlsx
├── fixtures/
│   └── base.ts                  # Custom fixtures (page objects, reachOverview, completeOrder)
├── pages/
│   ├── loginPage.ts
│   ├── productsPage.ts
│   ├── productDetailsPage.ts
│   ├── cartPage.ts
│   ├── checkoutInformationPage.ts
│   ├── checkoutOverviewPage.ts
│   └── orderConfirmationPage.ts
├── test-data/
│   ├── users.json               # Login credentials for each scenario
│   ├── products.json            # Product names, prices and ids
│   ├── customer.json            # Checkout customer details
│   ├── messages.ts              # Expected error and confirmation messages
│   └── routes.ts                # Page paths
├── tests/
│   ├── auth.setup.ts            # Logs in once and saves the session
│   ├── login.spec.ts
│   ├── products.spec.ts
│   ├── sorting.spec.ts
│   ├── productDetails.spec.ts
│   ├── cart.spec.ts
│   ├── checkoutInformation.spec.ts
│   ├── checkoutOverview.spec.ts
│   └── orderConfirmation.spec.ts
├── utils/
│   └── price.ts                 # Price parsing helper
├── playwright.config.ts
└── package.json
```

## Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- npm (comes with Node.js)

## Setup

```bash
# 1. Clone the repository
git clone https://github.com/Anasmohamedamd/saucedemo-playwright-automation.git
cd saucedemo-playwright-automation

# 2. Install dependencies
npm install

# 3. Install the Chromium browser used by the tests
npx playwright install chromium
```

## Running the Tests

```bash
# Run the whole suite
npx playwright test

# Run in headed mode (watch the browser)
npx playwright test --headed

# Open the interactive UI mode (good for debugging)
npx playwright test --ui

# Run a single spec file
npx playwright test tests/cart.spec.ts

# Run one test by title
npx playwright test -g "TC035"
```

## Continuous Integration

A GitHub Actions workflow (`.github/workflows/playwright.yml`) runs the full suite on every push and pull request to `main`. The HTML report is uploaded as a downloadable artifact on each run.

## Viewing the Report

![Playwright HTML report](docs/report.png)

```bash
npx playwright show-report
```

The report lists every test, grouped by file and module, with the setup step, the login tests and all the other modules. Failed or retried tests include a trace you can open to replay the run.

## How the Test Projects Are Organised

`playwright.config.ts` defines three projects:

| Project | Purpose | Starts logged in? |
|---|---|---|
| `setup` | Logs in once and saves the session to `playwright/.auth/user.json` | No |
| `login` | Login tests (TC001 - TC010) | No, by design |
| `chromium` | All other modules | Yes, using the saved session |

The `chromium` project depends on `setup`, so the login step always runs first. The login tests use an empty `storageState`, so they start from a logged-out browser and can test the login page itself.

The `playwright/.auth` folder holds session data and is excluded from Git.

## Design Decisions

- **Fixtures over repeated setup.** `reachOverview(products)` takes a test through add to cart, cart, checkout and the information form. `completeOrder(products)` builds on it and clicks Finish. Tests state only which products they need.
- **Data kept outside the tests.** If a price, message or route changes, it is edited in one file.
- **Retries and limited workers.** `workers` and `retries` are set in the config so the suite stays stable on machines with limited memory.

## Test Case Documentation

The manual test cases (ID, scenario, preconditions, steps, test data and expected result) are in `docs/SauceDemo_Test_Cases.xlsx`.

## Notes

- The tests run against the public SauceDemo demo site. The credentials in `test-data/users.json` are the ones published on the site's login page.
- Real credentials or secrets must never be committed. Use environment variables for anything private.

## Author

**Anas Mohamed**