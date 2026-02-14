import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import testData from '../utils/testData.json'

let loginPage;

test.beforeEach(async ({ page, context }) => {
    await context.clearCookies();
    await context.clearPermissions();
    loginPage = new LoginPage(page);
    await loginPage.navigate(testData.url);
    await expect(page).toHaveURL(/login/);
}); 

test('TC_L_01 - Valid Login', async ({ page }) => {

    await loginPage.login(testData.validUser.username, testData.validUser.password);
    await expect(page).toHaveURL(/dashboard/);
});


test('TC_L_02 - Invalid Passwod', async () => {

    await loginPage.login(testData.validUser.username, testData.invalidUser.password);
    await expect(loginPage.errorMessage).toHaveText("Invalid credentials");
});

test('TC_L_03 - Invalid Username', async ( ) => {

    await loginPage.login(testData.invalidUser.username, testData.validUser.password);
    await expect(loginPage.errorMessage).toHaveText("Invalid credentials");
});

test('TC_L_04 - Login with empty fields', async ( ) => {

    await loginPage.login('', '');
    await expect(loginPage.error_RequiredMsg).toHaveText("Required");
});


