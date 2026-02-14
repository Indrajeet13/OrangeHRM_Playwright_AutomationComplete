import {test, expect} from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import testData from "../utils/testData.json"
import {Dashboard} from "../pages/Dashboard"

let loginPage;
let dashboard;

test.beforeEach(async ({page, context}) => {
    await context.clearCookies();
    await context.clearPermissions();

    loginPage = new LoginPage(page);
    await loginPage.navigate(testData.url);
    await loginPage.login(testData.validUser.username, testData.validUser.password);
    await expect(page).toHaveURL(/dashboard/);

    dashboard = new Dashboard(page);
});

test('TC_LO_01	Logout from application', async () => {
    await dashboard.logout();
});


test('TC_LO_02	Verify user is redirected to login page', async () => {
    await dashboard.logout();
    await expect(loginPage.loginHeading).toBeVisible();
});
