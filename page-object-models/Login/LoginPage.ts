import { Page } from "@playwright/test";

export class LoginPage {
    constructor(public page: Page) {}

    get username() {
        //return this.page.locator('input[name="username"]');
        return this.page.locator("//input[@placeholder='Username']");
    }

    get password() {
        return this.page.locator("//input[@placeholder='Password']");
    }

    get loginBtn() {
        return this.page.locator('//button[@type=\'submit\']');
    }

    async login(username: string, password: string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginBtn.click();
    }

    async noCredentials() {
        await this.loginBtn.click();
        await this.page.getByText('Required').first().waitFor();
        await this.page.getByText('Required').nth(1).waitFor();
    }

    async wrongUsername(Username: string, Password: string) {
        await this.username.fill(Username);
        await this.password.fill(Password);
        await this.loginBtn.click();
        await this.page.getByText('Invalid credentials').waitFor();
    }

    async wrongPassword(Username: string, Password: string) {
        await this.username.fill(Username);
        await this.password.fill(Password);
        await this.loginBtn.click();
        await this.page.getByText('Invalid credentials').waitFor();
    }
}
