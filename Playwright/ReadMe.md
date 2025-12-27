# 🍬 SweetShop Playwright Tests

Automated E2E tests for SweetShop e-commerce application using Playwright with Page Object Model (POM) design pattern.

---

## 📁 Project Structure

```
sweetshop-playwright/
│
├── package.json               # npm dependencies and scripts
├── playwright.config.js       # Playwright configuration
│
├── tests/                     # Test files
│   └── sweetshop.spec.js      # Main test suite using Page Objects
│
├── pages/                     # Page Object Model (POM)
│   ├── basePage.js            # BasePage: common methods (click, fill, navigate)
│   ├── loginPage.js           # Login page object
│   ├── basketPage.js          # Basket page object
│   ├── homePage.js            # Home page object
│   └── aboutPage.js           # About page object
│
└── README.md                  # This file
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd sweetshop-playwright

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

---

## ▶️ Running Tests

```bash
# Run all tests (headless mode)
npm test

# Run tests in headed mode (visible browser)
npm run test:headed

# Run tests in UI mode (interactive)
npm run test:ui

# Run tests in debug mode
npm run test:debug

# Run specific test file
npx playwright test tests/sweetshop.spec.js

# Run tests on specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

---

## 📊 View Test Reports

```bash
# Show last test report
npm run report

# Generate and open HTML report
npx playwright show-report
```

---

## 🧪 Test Cases

The test suite includes the following test cases:

| Test ID | Test Case | Type | Status |
|---------|-----------|------|--------|
| TC-01 | Successful Login | Positive | ✅ |
| TC-02 | Invalid Login | Negative | ✅ |
| TC-03 | Add Product to Basket | Positive | ✅ |
| TC-04 | Empty Checkout Form Validation | Boundary | ✅ |
| TC-05 | Navigation from Basket to About | Navigation | ✅ |

### Test Coverage
- ✅ Form interactions (input fields + submit)
- ✅ Button/navigation interactions
- ✅ Negative scenarios (invalid input)
- ✅ Locator assertions
- ✅ URL assertions

---

## 🏗️ Page Object Model (POM)

### BasePage (`pages/basePage.js`)
Contains common methods used across all pages:
- `goto(url)` - Navigate to URL
- `click(selector)` - Click element
- `fill(selector, text)` - Fill input field
- `isVisible(selector)` - Check element visibility
- `getText(selector)` - Get element text
- `waitForNavigation()` - Wait for page navigation

### LoginPage (`pages/loginPage.js`)
Methods:
- `goto()` - Navigate to login page
- `login(email, password)` - Perform login
- `getErrorMessage()` - Get error message text
- `isWelcomeVisible()` - Check if welcome message is visible

### BasketPage (`pages/basketPage.js`)
Methods:
- `goto()` - Navigate to basket page
- `getBasketCount()` - Get basket item count
- `removeItem(index)` - Remove item from basket
- `getTotalPrice()` - Get total basket price
- `navigateToAbout()` - Navigate to About page

### HomePage (`pages/homePage.js`)
Methods:
- `goto()` - Navigate to home page
- `navigateToSweets()` - Navigate to sweets page
- `isWelcomeMessageVisible()` - Check welcome message

### AboutPage (`pages/aboutPage.js`)
Methods:
- `goto()` - Navigate to about page
- `isAboutContentVisible()` - Check if about content is visible
- `getHeadingText()` - Get page heading text

---

## ⚙️ Configuration

The `playwright.config.js` file contains:
- **Base URL**: Application URL (default: `http://localhost:8080`)
- **Browsers**: Chromium, Firefox, WebKit
- **Timeouts**: Action and navigation timeouts
- **Screenshots**: On failure
- **Videos**: On failure
- **Traces**: On first retry

### Key Configuration Options

```javascript
use: {
  baseURL: 'http://localhost:8080',
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  trace: 'on-first-retry',
}
```

---

## 🔑 Test Credentials

For testing the SweetShop application, use:
- **Email**: `testuser@example.com`
- **Password**: `ValidPassword123`

---

## 📝 Writing New Tests

### Example Test Structure

```javascript
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/loginPage');

test.describe('Login Tests', () => {
  test('should login successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.goto();
    await loginPage.login('testuser@example.com', 'ValidPassword123');
    
    await expect(page).toHaveURL(/.*home/);
    expect(await loginPage.isWelcomeVisible()).toBe(true);
  });
});
```

---

## 🐛 Troubleshooting

### Problem: Tests fail with "Connection Refused"
**Solution**: Ensure the application is running on the correct port (default: 8080)

```bash
# Start the application manually
npx http-server app -p 8080
```

### Problem: Element not found
**Solution**: Use Playwright Inspector to identify correct selectors

```bash
npx playwright codegen http://localhost:8080
```

### Problem: Tests timeout
**Solution**: Increase timeout in `playwright.config.js`

```javascript
use: {
  actionTimeout: 30000,
  navigationTimeout: 30000,
}
```

---

## 📚 Resources

- [Playwright Documentation](https://playwright.dev/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Selectors Guide](https://playwright.dev/docs/selectors)

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-test`)
3. Commit your changes (`git commit -m 'Add new test'`)
4. Push to the branch (`git push origin feature/new-test`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👤 Author

Your Name - [GitHub Profile](https://github.com/yourusername)

---

## 📧 Contact

For questions or issues, please open an issue on GitHub or contact: your.email@example.com