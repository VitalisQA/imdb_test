# IMDb Test Automation Project

## Description

This project is an example of test automation for the IMDb website using Playwright + TypeScript. The project is organized according to the Page Object Model (POM) principle and includes fixture examples for convenient page access.

## Main Features
- Tests for searching a movie and verifying its page
- Tests for IMDb Top 250 (checking the first movie, rating, year)
- Usage of Playwright fixtures for page access
- Configuration via .env
- Parallel test execution, reports (list, html)

## Project Structure
```
├── pages/           # Page Object classes
├── pages/components # Page components (header, footer, ...)
├── fixtures/        # Playwright fixtures (pm-fixture.ts)
├── tests/           # Test cases
├── playwright.config.ts
├── README.md
```

## Installation
1. Install dependencies:
   ```bash
   npm install
   ```
2. Install all required browsers aand their dependencies for Playwright:
   ```bash
   npx playwright install --with-deps
   ```
3. (Optional) Create a `.env` file for settings (e.g., FRONTEND_URL).

## Running Tests
- Run all tests:
  ```bash
  npx playwright test
  ```
- Run in a specific browser:
  ```bash
  npx playwright test --project="Google Chrome"
  ```
- In headed mode:
  ```bash
  npx playwright test --headed
  ```
- View html report:
  ```bash
  npx playwright show-report
  ```

## Notes
- For correct Playwright operation, additional libraries may be required (see the official Playwright documentation for your OS).

---
