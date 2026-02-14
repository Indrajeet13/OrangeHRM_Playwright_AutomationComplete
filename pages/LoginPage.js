export class LoginPage {
    
    constructor(page){
        
        this.page = page;
        this.usernameInput = page.getByRole('textbox', {name: 'Username'});
        this.passwordInput = page.getByRole('textbox', {name: 'Password'});
        this.loginButton = page.getByRole('button', { name: 'Login' });

        this.errorMessage = page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']");
        this.error_RequiredMsg = page.locator("//div[@class='orangehrm-login-slot-wrapper']//div[1]//div[1]//span[1]");

        this.loginHeading = page.getByRole('heading', {name: 'Login'});

    }

    async navigate(url) {
        await this.page.goto(url, {
                waitUntil: 'domcontentloaded',
                timeout: 60000
        });
    }

    async login(Username, Password) {
        await this.usernameInput.fill(Username);
        await this.passwordInput.fill(Password);
        await this.loginButton.click();
    }


}