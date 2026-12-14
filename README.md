# Playwright TypeScript Hybrid (UI + API) Test Automation Framework
[![Playwright Tests](https://github.com/myasiru/saucedemo-playwright-hybrid-framework/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/myasiru/saucedemo-playwright-hybrid-framework/actions/workflows/playwright.yml)

[![Playwright](https://img.shields.io/badge/Playwright-1.50+-45ba4b?style=for-the-badge&logo=playwright&logoColor=white)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7+-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B%20%7C%2022%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![CI Workflow](https://img.shields.io/badge/CI-GitHub_Actions-2088ff?style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/)

A production-grade, highly scalable **Hybrid (UI + API) Test Automation Framework** engineered with **Playwright** and **TypeScript** adhering to Test-Driven Development (TDD) principles and strict type safety (zero `any`).

---

## 🎯 Target Platforms

| Layer | Platform / Application | Scope |
| :--- | :--- | :--- |
| **UI Testing** | [SauceDemo E-Commerce](https://www.saucedemo.com/) | Authentication, product catalog, sorting, cart management, multi-step checkout, and end-to-end purchasing |
| **API Testing** | [ReqRes API](https://reqres.in/) | RESTful endpoints: user authentication, registration, user list pagination, retrieval, creation, updates, and deletion |

---

## 🌟 Architecture & Key Features

- **Page Object Model (POM) with `BasePage` Inheritance**: Encapsulates common browser actions, dynamic locator waiting, navigation, and page-level assertions.
- **Component / Module Pattern**: Modularized header navigation (`NavbarComponent`) and catalog sorting (`FilterComponent`) separated into `src/components/`.
- **Fast Login via API / Session Bypass**: Injects authenticated session cookies (`session-username=standard_user`) into the browser context via custom fixtures (`authenticatedPage`), completely bypassing repetitive login screens on downstream UI tests (`products`, `cart`, `checkout`). Manual UI login is isolated solely to `login.spec.ts`.
- **Strictly Typed API Client Wrapper**: Custom `ApiClient` wrapping Playwright's `APIRequestContext` for type-safe `GET`, `POST`, `PUT`, `DELETE` operations, query params, headers, and response payload validation.
- **Custom Fixtures**: Extends Playwright `test` to automatically inject pre-initialized Page Objects, ApiClient instances, and pre-authenticated session contexts into tests.
- **Granular Tagging Strategy**: Every test is categorized with `@smoke`, `@regression`, `@ui`, `@api`, `@positive`, and `@negative` for fast CLI filtering.
- **Built-in HTML Reports & Failure Artifacts**: Automated recording with `trace: 'on-first-retry'`, `screenshot: 'only-on-failure'`, and `video: 'retain-on-failure'`.
- **Parallel CI/CD Pipelines**: Matrix jobs in GitHub Actions executing `@smoke` and `@regression` suites concurrently with automatic artifact publishing.

---

## 📂 Directory Structure

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml         # GitHub Actions matrix workflow (@smoke & @regression)
├── src/
│   ├── api/
│   │   ├── apiClient.ts           # Playwright API request wrapper (generic, strictly typed)
│   │   └── endpoints.ts           # Centralized API endpoint constants
│   ├── config/
│   │   └── env.config.ts          # Strongly typed environment configuration
│   ├── components/
│   │   ├── NavbarComponent.ts     # Header, cart icon/badge, and burger menu
│   │   └── FilterComponent.ts     # Product sorting dropdown
│   ├── fixtures/
│   │   └── page.fixtures.ts       # Extended test fixtures (Page Objects, API, session bypass)
│   ├── pages/
│   │   ├── BasePage.ts            # Base POM class with reusable actions and assertions
│   │   ├── LoginPage.ts           # UI Login Page Object
│   │   ├── ProductsPage.ts        # Inventory Catalog Page Object
│   │   ├── CartPage.ts            # Shopping Cart Page Object
│   │   └── CheckoutPage.ts        # Multi-step Checkout Page Object
│   ├── test-data/
│   │   └── user.data.ts           # Typed UI credentials, customer profiles, and API payloads
│   └── utils/
│       └── logger.ts              # Timestamped structured console logger
├── tests/
│   ├── ui/
│   │   ├── login.spec.ts          # 3 UI Login tests (valid, invalid password, locked-out)
│   │   ├── products.spec.ts       # 3 Inventory tests (catalog, sorting, add-to-cart)
│   │   ├── cart.spec.ts           # 3 Cart tests (item verification, removal, navigation)
│   │   ├── checkout.spec.ts       # 3 Checkout tests (validation, pricing, completion)
│   │   └── e2e-purchase.spec.ts   # Full End-to-End purchase journey
│   └── api/
│       ├── api-auth.spec.ts       # Auth endpoints (positive login/register, 400 Bad Request)
│       └── api-users.spec.ts      # User CRUD endpoints (GET list, GET 200, GET 404, POST, PUT, DELETE)
├── .env                           # Local active environment variables
├── .env.example                   # Template environment configuration
├── .gitignore                     # Git exclusion rules
├── package.json                   # Project dependencies and test scripts
├── playwright.config.ts           # Playwright configuration (Chrome active, Firefox commented)
├── tsconfig.json                  # Strict TypeScript configuration
└── README.md                      # Framework documentation
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18+ (v20+ or v22+ recommended)
- **npm**: v9+

### 1. Installation

Clone this repository and install dependencies:

```bash
npm install
```

Install Playwright browsers (Chromium):

```bash
npx playwright install chromium
```

### 2. Environment Configuration

Copy the example environment file if not already present:

```bash
cp .env.example .env
```

Review or customize values in `.env`:

```env
BASE_URL_UI=https://www.saucedemo.com
BASE_URL_API=https://reqres.in/api
STANDARD_USER=standard_user
STANDARD_PASSWORD=secret_sauce
LOCKED_OUT_USER=locked_out_user
HEADLESS=true
```

---

## 🧪 Test Execution Commands

### Run Full Test Suite
```bash
npm test
```

### Run UI Test Suite Only
```bash
npm run test:ui
```

### Run API Test Suite Only
```bash
npm run test:api
```

### Run Smoke Test Suite
```bash
npm run test:smoke
```

### Run Regression Test Suite
```bash
npm run test:regression
```

### Filter by Custom Playwright Tags
```bash
# Run all negative test cases
npx playwright test --grep "@negative"

# Run positive API tests
npx playwright test --grep "@api.*@positive"
```

### Run in Headed Browser Mode (Visual UI)
```bash
npm run test:headed
```

### Run in Interactive Debugger Mode
```bash
npm run test:debug
```

### Type Checking
```bash
npm run typecheck
```

---

## 📊 Test Reporting & Artifacts

After running tests, open the interactive HTML report:

```bash
npm run report
```

The report provides:
- Detailed step-by-step logs and screenshots for failed tests.
- Tracing timeline with DOM snapshots and network request details (`test:trace`).
- Execution duration, pass/fail metrics, and browser version details.

---

## 🌐 Browser Configuration

Configured in `playwright.config.ts`:
- **Default Active Browser**: Chromium (`Desktop Chrome`).
- **Secondary Browsers**: Firefox is pre-configured and commented out in `playwright.config.ts`. To enable cross-browser testing with Firefox, uncomment the `Desktop Firefox` project in `playwright.config.ts` and run `npx playwright install firefox`.

---

## 🔄 CI/CD Integration (GitHub Actions)

The workflow located in `.github/workflows/playwright.yml`:
1. Triggers automatically on `push` and `pull_request` to `main` or `master`.
2. Supports manual trigger via `workflow_dispatch`.
3. Runs two parallel matrix jobs:
   - **`@smoke` job**: Runs critical path smoke tests for both UI and API.
   - **`@regression` job**: Runs full edge-case, negative, and data validation suites.
4. Archives and uploads Playwright HTML reports as downloadable build artifacts with a 14-day retention period.

---

## 🛡️ Clean Code & TypeScript Conventions

- **Zero `any`**: All test files, fixtures, components, and API responses are typed with interfaces.
- **Dynamic Element Waits**: Uses Playwright's built-in auto-waiting rather than hard-coded sleeps.
- **Fail-Fast Asserts**: Clear, deterministic assertions with contextual failure messages.
