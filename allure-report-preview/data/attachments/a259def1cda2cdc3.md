# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> OrangeHRM login >> rejects invalid credentials with an accessible error
- Location: tests\login.spec.js:30:3

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img "company-branding" [ref=e8]
    - generic [ref=e9]:
      - heading "Login" [level=5] [ref=e10]
      - generic [ref=e11]:
        - generic [ref=e13]:
          - paragraph [ref=e14]: "Username : Admin"
          - paragraph [ref=e15]: "Password : admin123"
        - generic [ref=e16]:
          - generic [ref=e18]:
            - generic [ref=e19]:
              - generic [ref=e20]: 
              - generic [ref=e21]: Username
            - textbox "Username" [active] [ref=e23]
          - generic [ref=e25]:
            - generic [ref=e26]:
              - generic [ref=e27]: 
              - generic [ref=e28]: Password
            - textbox "Password" [ref=e30]
          - button "Login" [ref=e32] [cursor=pointer]
          - paragraph [ref=e34] [cursor=pointer]: Forgot your password?
      - generic [ref=e35]:
        - generic [ref=e36]:
          - link [ref=e37] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/orangehrm/mycompany/
          - link [ref=e40] [cursor=pointer]:
            - /url: https://www.facebook.com/OrangeHRM/
          - link [ref=e43] [cursor=pointer]:
            - /url: https://twitter.com/orangehrm?lang=en
          - link [ref=e46] [cursor=pointer]:
            - /url: https://www.youtube.com/c/OrangeHRMInc
        - generic [ref=e49]:
          - paragraph [ref=e50]: OrangeHRM OS 5.9
          - paragraph [ref=e51]:
            - text: © 2005 - 2026
            - link "OrangeHRM, Inc" [ref=e52] [cursor=pointer]:
              - /url: http://www.orangehrm.com
            - text: . All rights reserved.
  - img "orangehrm-logo" [ref=e54]
```

# Test source

```ts
  1  | // @ts-check
  2  | import { test, expect } from '@playwright/test';
  3  | import * as allure from 'allure-js-commons';
  4  | import { LoginPage } from '../pages/LoginPage.js';
  5  | 
  6  | test.describe('OrangeHRM login', () => {
  7  |   let loginPage;
  8  | 
> 9  |   test.beforeEach(async ({ page }) => {
     |        ^ Test timeout of 30000ms exceeded while running "beforeEach" hook.
  10 |     loginPage = new LoginPage(page);
  11 |     await loginPage.goto();
  12 |   });
  13 | 
  14 |   test('logs in successfully with valid demo credentials', async ({ page }) => {
  15 |     await allure.description('Verifies that valid OrangeHRM demo credentials open the authenticated dashboard.');
  16 |     await allure.epic('Authentication');
  17 |     await allure.feature('Login');
  18 |     await allure.story('Successful login');
  19 | 
  20 |     await test.step('Submit valid demo credentials', async () => {
  21 |       await loginPage.login('Admin', 'admin123');
  22 |     });
  23 | 
  24 |     await test.step('Verify the authenticated dashboard', async () => {
  25 |       await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index/);
  26 |       await expect(loginPage.dashboardHeading).toBeVisible();
  27 |     });
  28 |   });
  29 | 
  30 |   test('rejects invalid credentials with an accessible error', async () => {
  31 |     await allure.description('Verifies that an invalid password is rejected and an error alert is displayed.');
  32 |     await allure.epic('Authentication');
  33 |     await allure.feature('Login');
  34 |     await allure.story('Invalid login');
  35 | 
  36 |     await test.step('Submit an invalid password', async () => {
  37 |       await loginPage.login('Admin', 'invalid-password');
  38 |     });
  39 | 
  40 |     await test.step('Verify the login error alert', async () => {
  41 |       await loginPage.expectLoginError();
  42 |     });
  43 |   });
  44 | });
  45 | 
```