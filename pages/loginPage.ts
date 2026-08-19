import { Page } from "@playwright/test";

export class LoginPage {
    usernameInput: import("playwright-core").Locator;
    page: Page;
    passwordInput: import("playwright-core").Locator;
    loginButton: import("playwright-core").Locator;
    // homepageName: import("playwright-core").Locator;
    // Constructor
    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.locator('button[type="submit"]');
        // this.homepageName = page.locator("//h6[normalize-space()='Dashboard']");
    }

    // Method to perform login
    async gotoLoginPage() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    }

    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        await this.page.waitForTimeout(2000);
        // await this.homepageName.waitFor({ state: 'visible' });
    }
}