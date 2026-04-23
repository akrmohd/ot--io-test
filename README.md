# ot--io-test
# 🔐 Playwright Security Testing Framework

This project implements a **Playwright + TypeScript automation framework** to validate:

* Secure login flows
* XSS & input validation vulnerabilities
* Session management & authentication security

---

## 📁 Project Structure

```
OT--IO-TEST/
├── tests/
│   ├── auth/
│   └── security/
├── pages/
├── utils/
├── test-data/
├── reports/
├── playwright.config.ts
```

---

## 🚀 Setup Instructions

### 1. Clone the repository

```
git clone https://github.com/akrmohd/ot--io-test.git
cd ot--io-test
```

### 2. Install dependencies

```
npm install
```

### 3. Install Playwright browsers

```
npx playwright install
```

---

## ▶️ Running Tests

### Run all tests

```
npx playwright test
```

### Run specific suite

```
npx playwright test tests/auth
npx playwright test tests/security
```

---

## 📊 Test Reports

After execution:

```
npx playwright show-report reports/html-report
```

Artifacts generated:

* screenshots (on failure)
* trace files
* logs

---

# 📌 Assumptions

The following assumptions were made while designing and implementing this framework:

🔐 Application Behavior

The application follows a standard authentication flow:
/login → successful redirect to /dashboard
Invalid credentials trigger a visible error message in UI
Protected routes require authentication and redirect to login after logout

🌐 Test Environments
Public demo applications are used:
OrangeHRM for authentication and session testing
Herokuapp for input validation scenarios
These environments are assumed to be stable and accessible during test execution

🛡️ Security Handling
CAPTCHA, MFA, and bot protection mechanisms:
are detected, not bypassed
are treated as valid defensive behaviors
Backend validation and sanitization are assumed to be implemented correctly in demo apps

🧪 Test Scope
Testing is primarily performed at the UI level
API-level validation is out of scope for this implementation
Input validation checks focus on observable browser-side behavior

## 👨‍💻 Author

Automation framework built as part of a **secure testing assessment**

