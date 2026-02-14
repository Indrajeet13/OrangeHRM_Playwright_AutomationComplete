export class PIM {

    constructor(page) {
        
        //Navigation
        this.page = page;
        this.PIMModuleBtn = page.getByRole('link', {name: 'PIM'});
        
        //Employee List
        this.employeeListBtn = page.getByRole('link', { name: 'Employee List' })
        this.searchEmployeeName = page.locator("(//input[@placeholder='Type for hints...'])[1]");
        this.searchEmployeeID = page.locator("//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']");
        this.employeeStatusDropdown = page.locator("(//div[@class='oxd-select-text--after']//i[@class='oxd-icon bi-caret-down-fill oxd-select-text--arrow'])[1]");
        this.pimHeader = page.locator('.oxd-topbar-header-breadcrumb');
        this.includeDropdown = page.locator("(//div[@class='oxd-select-text--after']//i)[2]");

        //Add Employee
        this.addEmployeeBtn = page.getByRole('link', { name: 'Add Employee' });
        this.firstName = page.getByRole('textbox', {name: 'First Name' });
        this.middleName = page.getByRole('textbox', { name: 'Middle Name' });
        this.lastName = page.getByRole('textbox', { name: 'Last Name' });
        this.employeeID = page.locator("//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']");
        this.saveBtn =  page.getByRole('button', {name: 'Save'});
        this.successToasterMsg = page.getByText('Successfully Saved', {exact: true});
        this.saveBtnEmpList = page.locator('button').filter({ hasText: 'Save' }).first();

        // Employee edit
        this.firstResultRow = page.locator('.oxd-table-body .oxd-table-card').first();
        this.editLastName = page.getByRole('textbox', { name: 'Last Name' });
        this.updateSuccessToast = page.getByText('Successfully Updated', { exact: true });

        //Delete employee
        this.deleteButton = page.locator('.oxd-icon-button.oxd-table-cell-action-space .oxd-icon.bi-trash').first();
        this.confirmDeleteBtn = page.getByRole('Button', {name: 'Yes, Delete'});
        this.deleteSuccesToast = page.getByText('Successfully Deleted', {exact: true});
    };

    async clickOnPIM_Module() {
        await this.PIMModuleBtn.click();
    }

    async selectEmployeeStatus(empStatus) {
        const statusOption = this.page.locator(`//span[normalize-space()='${empStatus}']`); 

        await statusOption.waitFor({ state: 'visible' });
        await statusOption.scrollIntoViewIfNeeded();
        await statusOption.click();
    }

    async selectIncludeOption(includeOption){
        const includeOptionName = this.page.locator(`//span[normalize-space()='${includeOption}']`);
        
        await includeOptionName.waitFor({ state: 'visible' });
        await includeOptionName.scrollIntoViewIfNeeded();
        await includeOptionName.click();
    }

    async addEmployee(FirstName, MiddleName, LastName, empID) {
        await this.addEmployeeBtn.click();
         await this.firstName.waitFor({ state: 'visible' });
        await this.firstName.fill(FirstName);
        await this.middleName.fill(MiddleName);
        await this.lastName.fill(LastName);
        await this.employeeID.fill(empID.toString());

        await this.saveBtn.click();

    }


    async searchEmployee(employeeName, empID, empStatus, includeOption){ 
        await this.employeeListBtn.click();
        await this.searchEmployeeName.fill(employeeName);
        await this.searchEmployeeID.fill(empID.toString());
        await this.employeeStatusDropdown.click();
        await this.selectEmployeeStatus(empStatus);
        await this.includeDropdown.click();
        await this.selectIncludeOption(includeOption);
    }

    async editEmployeeLastName(newLastName) {
        await this.firstResultRow.click(); // open employee details

        await this.editLastName.waitFor({ state: 'visible' });
        await this.editLastName.fill(newLastName);

        await this.saveBtn.click();
        await this.updateSuccessToast.waitFor({ state: 'visible' });
    }

    async deleteEmployee() {
        await this.deleteButton.click();
        await this.confirmDeleteBtn.click();
        await this.deleteSuccesToast.waitFor({state: 'visible'});
    }


}