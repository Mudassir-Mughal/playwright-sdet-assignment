# SDET Assignment - Playwright Automation Framework

## Overview

This project implements UI and API test automation using Playwright with JavaScript following the Page Object Model (POM) design pattern.

---

## Tech Stack

* Playwright
* JavaScript
* Node.js
* dotenv

---

## Project Structure

```text
SDETASSIGNMENT
│
├── api
│   └── WeatherApi.js
│
├── pages
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
│
├── test-data
│   └── userData.js
│
├── tests
│   ├── api
│   │   └── weatherApi.spec.js
│   │
│   └── ui
│       ├── login.spec.js
│       ├── cart.spec.js
│       └── checkout.spec.js
│
├── .env
├── playwright.config.js
└── README.md
```

---

## Scenarios Covered

### Scenario 1 - User Login

* Navigate to SauceDemo
* Enter valid credentials
* Click Login
* Verify successful navigation to Inventory page

### Scenario 2 - Checkout Process

* Login to application
* Add product to cart
* Verify product in cart
* Complete checkout process
* Verify order confirmation message

### Scenario 3 - Weather API Validation

* Call OpenWeather API
* Validate response status code (200)
* Validate city name
* Validate temperature value

---

## Setup

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Create a .env file:

```env
BASE_URL=https://www.saucedemo.com/
API_KEY=YOUR_OPENWEATHER_API_KEY
```

---

## Run All Tests

```bash
npx playwright test
```

---

## Run UI Tests

```bash
npx playwright test tests/ui
```

---

## Run API Tests

```bash
npx playwright test tests/api
```

---

## Run Playwright UI Mode

```bash
npx playwright test --ui
```

---

## Design Pattern

This framework follows the Page Object Model (POM) design pattern by separating page-specific actions and locators from test scripts, improving readability, maintainability, and reusability.
