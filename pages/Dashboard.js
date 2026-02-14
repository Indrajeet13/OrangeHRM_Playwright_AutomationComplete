export class Dashboard {

    constructor(page) {
        this.page = page;
        this.dashboardHeader = page.getByRole('heading', { name: 'Dashboard' });
        this.userDropdown = page.locator('.oxd-userdropdown-name');
        this.logoutButton = page.getByRole('menuitem', { name: 'Logout' });
        this.sideMenu = page.getByRole('textbox', { name: 'Search' })

    }

    async verifyDashboardLoaded() {
        await this.dashboardHeader.waitFor({ state: 'visible' });
    }

    async logout() {
        await this.userDropdown.click();
        await this.logoutButton.click();
    }


}