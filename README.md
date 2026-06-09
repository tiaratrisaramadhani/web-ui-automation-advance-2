# Web UI Automation Testing Framework

## Overview

This project is a Web UI Automation Testing Framework developed using JavaScript and Selenium WebDriver. The framework follows the Page Object Model (POM) design pattern to improve test maintainability, reusability, and scalability.

The project includes automated test execution, visual validation through screenshots, and detailed test reporting using Mochawesome.

---

## Objectives

* Automate end-to-end web application testing
* Implement Page Object Model (POM) architecture
* Generate comprehensive test reports
* Capture screenshots during test execution
* Improve testing efficiency and regression coverage

---

## Features

- Page Object Model (POM) implementation
- Automated UI test execution
- Mochawesome HTML reports
- Screenshot evidence generation
- Modular and maintainable framework structure
- Regression testing support

---

## Project Structure

```text
web-ui-automation/
│
├── pages/                # Page Object classes
├── test/                 # Test scripts
├── screenshots/          # Test execution screenshots
├── mochawesome-report/   # HTML reports
│
├── package.json
├── package-lock.json
└── .gitignore
```

---

## Technology Stack

- JavaScript
- Node.js
- Selenium WebDriver
- Mocha
- Mochawesome

---

## Test Coverage

### Authentication Testing

- Verify login with valid credentials
- Verify login with invalid credentials
- Validate error messages
- Verify logout functionality

### UI Validation

- Verify page elements visibility
- Validate navigation flow
- Verify user interactions

### Visual Testing

- Capture screenshots during execution
- Validate UI consistency

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd web-ui-automation
```

Install dependencies:

```bash
npm install
```

---

## Running Tests

Run all automated tests:

```bash
npm test
```

or

```bash
npx mocha
```

---

## Test Reporting

After test execution, open the generated Mochawesome report:

```text
mochawesome-report/mochawesome.html
```

The report contains:

- Execution summary
- Passed and failed test cases
- Error details
- Execution duration
- Screenshot references

---

## Screenshot Evidence

All screenshots generated during test execution are stored in:

```text
screenshots/
```

These screenshots can be used as supporting evidence for:
 - Defect reporting
 - Test documentation
 - Regression testing results

---

## Design Pattern

This framework implements the Page Object Model (POM) design pattern.

Benefits:
 - Improved maintainability
 - Better code organization
 - Reduced code duplication
 - Easier scalability

---

## Learning Outcomes

Through this project, I gained hands-on experience in:

 - UI Test Automation
 - Selenium WebDriver
 - Page Object Model (POM)
 - Test Reporting with Mochawesome
 - Automation Framework Design
 - Visual Testing
 - Test Case Implementation
