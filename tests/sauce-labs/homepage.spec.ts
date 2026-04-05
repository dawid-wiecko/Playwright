import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await expect(page).toHaveTitle('Swag Labs');
});

async function getCredentials(page: any) {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="login-credentials"]').click();
  const credentials = await page.locator('#login_credentials');
  var credentialsText = await credentials?.innerText();
  var splitCredentials = credentialsText?.split('\n');
  var password = await page.getElementByClass('login_password');
  var passwordText = await password?.innerText();
  console.log('Credentials: ' + credentialsText);
  console.log('Password: ' + passwordText);
  return { credentials: credentialsText, password: passwordText };
}

test('get credentials', async ({ page }) => {
  var { credentials, password } = await getCredentials(page);
  // Continue with login logic...
});
