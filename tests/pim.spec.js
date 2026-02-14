import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PIM } from '../pages/PIM.js';
import testData from '../utils/testData.json';

let pim;
let loginPage;
let empID;

test.beforeEach(async ({ page, context }) => {

    await context.clearCookies();
    await context.clearPermissions();

    empID = Math.floor(Math.random() * 1000);
    pim = new PIM(page);
    loginPage = new LoginPage(page);

    await loginPage.navigate(testData.url);
    await loginPage.login(testData.validUser.username, testData.validUser.password); 
    await pim.clickOnPIM_Module();
    await pim.pimHeader.waitFor({ state: 'visible' });
});


test('TC_PIM_01 - Navigate to PIM module', async () => {    
    await expect(pim.pimHeader).toBeVisible();
});

test('TC_PIM_02 - Add new employee', async () => {
    
    await pim.addEmployee(
       testData.addEmployeeDetails.firstname,
        testData.addEmployeeDetails.middlename,
        testData.addEmployeeDetails.lastname,
        empID
    );
    await expect(pim.successToasterMsg).toBeVisible();
    
});

test('TC_PIM_03 - Search employee by name', async () => {
    
    await pim.searchEmployee(
        testData.addEmployeeDetails.firstname,
        empID,
        testData.searchEmployeeDetails.employeeStatus,
        testData.searchEmployeeDetails.include
    )   
});

test('TC_PIM_04 - Edit employee details', async () => {
   
    await pim.editEmployeeLastName(testData.editEmployeeByLastName);
    await expect(pim.updateSuccessToast).toBeVisible();
});

test('TC_PIM_05 - Delete employee', async () => {
   
    await pim.deleteEmployee();
    await expect(pim.deleteSuccesToast).toBeVisible();
});
