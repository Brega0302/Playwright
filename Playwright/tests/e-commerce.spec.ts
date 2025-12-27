import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SweetsPage } from '../pages/SweetPage';
import { BasketPage } from '../pages/BasketPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { AboutPage } from '../pages/AboutPage';

test.describe('E-commerce Application Tests', () => {
  // TC-01: Successful Login
test('TC-01: Verify successful login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    // Navigate to the Login page
    await loginPage.goto();
    
    // Enter valid credentials and submit
    await loginPage.loginWithValidCredentials();
    
    // Expected Result: User is redirected to the home page
    await expect(page).toHaveURL('/home');
    
    // Additional locator assertion - verify user is logged in
    await expect(loginPage.welcomeMessage).toBeVisible();
});

  // TC-02: Invalid Login (Negative Test)
test('TC-02: Verify login fails with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    // Navigate to the Login page
    await loginPage.goto();
    
    // Enter invalid credentials (unregistered email with @)
    await loginPage.loginWithInvalidCredentials();
    
    // Expected Result: Error message is displayed and access is denied
    await expect(loginPage.errorMessage).toBeVisible();
    
    // URL assertion - Verify user is NOT redirected (still on login page)
    await expect(page).toHaveURL(/.*login/);
});

  // TC-03: Add to Basket (Positive)
test('TC-03: Verify product can be added to basket', async ({ page }) => {
    const sweetsPage = new SweetsPage(page);
    const basketPage = new BasketPage(page);
    
    // Navigate to the Browse Sweets page
    await sweetsPage.goto();
    
    // Click Add to Basket on a product
    await sweetsPage.addFirstProductToBasket();
    
    // Expected Result: Basket count badge updates to 1
    await expect(basketPage.basketCountBadge).toHaveText('1');
    
    // Additional locator assertion - verify basket icon is visible
    await expect(basketPage.basketIcon).toBeVisible();
});

  // TC-04: Empty Checkout (Boundary Test)
test('TC-04: Verify validation errors on empty checkout form', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    
    // Navigate to the Checkout page
    await checkoutPage.goto();
    
    // Click Continue without entering any data
    await checkoutPage.submitEmptyForm();
    
    // Expected Result: Validation errors are displayed for required fields
    await expect(checkoutPage.nameErrorMessage).toBeVisible();
    await expect(checkoutPage.addressErrorMessage).toBeVisible();
    await expect(checkoutPage.zipCodeErrorMessage).toBeVisible();
    
    // URL assertion - Verify submission is blocked (user stays on checkout page)
    await expect(page).toHaveURL(/.*checkout/);
});

  // TC-05: Verify About page navigation from Basket page
test('TC-05: Verify About page navigation from Basket page', async ({ page }) => {
    const sweetsPage = new SweetsPage(page);
    const basketPage = new BasketPage(page);
    const aboutPage = new AboutPage(page);
    
    // Navigate to the Home page
    await page.goto('/');
    
    // Add any product to the basket
    await sweetsPage.goto();
    await sweetsPage.addFirstProductToBasket();
    
    // Navigate to the Basket page
    await basketPage.goto();
    
    // Click the About link in the navigation bar
    await basketPage.navigateToAboutPage();
    
    // URL assertion - Expected Result: User is redirected to the About page
    await expect(page).toHaveURL('/about');
    
    // Locator assertion - Verify About content is displayed
    await expect(aboutPage.aboutHeading).toBeVisible();
});

});
