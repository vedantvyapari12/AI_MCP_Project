// @ts-check
import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { LoginPage } from '../pages/LoginPage.js';

test.describe('OrangeHRM login', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('logs in successfully with valid demo credentials', async ({ page }) => {
    await allure.description('Verifies that valid OrangeHRM demo credentials open the authenticated dashboard.');
    await allure.epic('Authentication');
    await allure.feature('Login');
    await allure.story('Successful login');

    await test.step('Submit valid demo credentials', async () => {
      await loginPage.login('Admin', 'admin123');
    });

    await test.step('Verify the authenticated dashboard', async () => {
      await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index/);
      await expect(loginPage.dashboardHeading).toBeVisible();
    });
  });

  test('rejects invalid credentials with an accessible error', async () => {
    await allure.description('Verifies that an invalid password is rejected and an error alert is displayed.');
    await allure.epic('Authentication');
    await allure.feature('Login');
    await allure.story('Invalid login');

    await test.step('Submit an invalid password', async () => {
      await loginPage.login('Admin', 'invalid-password');
    });

    await test.step('Verify the login error alert', async () => {
      await loginPage.expectLoginError();
    });
  });
});
