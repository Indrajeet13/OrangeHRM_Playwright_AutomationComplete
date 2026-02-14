import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { Dashboard } from '../pages/Dashboard';
import testData from '../utils/testData.json'

let loginPage;
let dashboard;

test.beforeEach(async ({page, context}) => {
    await context.clearCookies();
    await context.clearPermissions();

    loginPage = new LoginPage(page);
    dashboard = new Dashboard(page);

    await loginPage.navigate(testData.url);
    await loginPage.login(testData.validUser.username, testData.validUser.password);

    await dashboard.verifyDashboardLoaded();
});

test.afterEach(async () => {
    if(await dashboard.dashboardHeader.isVisible()){
        await dashboard.logout();
    }
});

test('TC_D_01 - Verify Dashboard page loads successfully', async () => {
    await expect(dashboard.dashboardHeader).toBeVisible();
});

test('TC_D_02 - Verify logged-in username is displayed', async () => { 
    await expect(dashboard.userDropdown).toBeVisible();
});

test('TC_D_03 - Verify side menu options are visible', async () => {
    await expect(dashboard.sideMenu).toBeVisible();
});

test('TC_D_04 - Verify logout functionality', async ({page}) => {
    await dashboard.logout();
    await expect(page).toHaveURL(/login/);
});