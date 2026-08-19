
import { expect, Page } from "@playwright/test";

export class AdminPage {
    page: Page;
    addNewAdminButton: import("playwright-core").Locator;
    adduserName: import("playwright-core").Locator;
    dropdownicons: import("playwright-core").Locator; //dropdown icons for user role and status
    dropdownValues: import("playwright-core").Locator; //dropdown values for user role and status
    employeeNameInput: import("playwright-core").Locator;
    username: import("playwright-core").Locator;
    userPassword: import("playwright-core").Locator;
    userConfirmPassword: import("playwright-core").Locator;
    userSaveButton: import("playwright-core").Locator;

    constructor(page: Page) {
        this.page = page;
        this.addNewAdminButton = page.locator("//button[normalize-space()='Add']");
        this.adduserName = page.locator("//h6[normalize-space()='Add User']");
        this.dropdownicons = page.locator("form i"); //dropdown icons for user role and status
        this. dropdownValues = page.locator("div[role=listbox] span"); //dropdown values for user role and status
        this.employeeNameInput = page.getByPlaceholder("Type for hints..."); //input field for employee name
        this.username = page.locator(".oxd-input.oxd-input--focus.oxd-input--error"); //input field for username
        this.userPassword = page.locator(".oxd-input.oxd-input--focus"); //input field for user password
        this.userConfirmPassword = page.locator("div[class='oxd-grid-item oxd-grid-item--gutters'] div[class='oxd-input-group oxd-input-field-bottom-space'] div input[type='password']"); //input field for user confirm password
        this.userSaveButton = page.locator("button[type='submit']"); //button for saving user details
    }

    async clickAddNewAdminButton() {
        await this.addNewAdminButton.click();
        expect(await this.adduserName.isVisible());
        await this.page.waitForTimeout(2000);
    }

    ///// bootstrap dynamic dropdown click method
    async clickUserRoleDropdownIcon(dropdownValue: string) {
        await this.dropdownicons.nth(0).click();
        const count: number = await this.dropdownValues.count();
        console.log(`Total dropdown values: ${count}`);

        for (let i = 0; i < count; i++) {
            const icon = await this.dropdownValues.nth(i).innerText();
            if (icon === dropdownValue) {
                await this.dropdownValues.nth(i).click();
                await this.page.waitForTimeout(2000);
                break;
            }
        }
    }

    ///// bootstrap dynamic dropdown click method
    async clickStatusDropdownIcon(dropdownValue: string) {
        await this.dropdownicons.nth(1).click();
        const count: number = await this.dropdownValues.count();
        console.log(`Total dropdown values: ${count}`);

        for (let i = 0; i < count; i++) {
            const icon = await this.dropdownValues.nth(i).innerText();
            if (icon === dropdownValue) {
                await this.dropdownValues.nth(i).click();
                await this.page.waitForTimeout(2000);
                break;
            }
    
        }
    }

     ///Generate a random username for the user
    generateRandomUserName(): string {
        const random = Math.random().toString(36).slice(-6);
        return `TestName@${random}123`;
    }

    async enterEmployeeName() {
        await this.employeeNameInput.fill(this.generateRandomUserName());
        await this.page.waitForTimeout(2000);
    }

    async enterUsername() {
        await this.username.fill(this.generateRandomUserName());
        await this.page.waitForTimeout(2000);
    }

    ///Generate a random password for the user
    generateRandomPassword(): string {
        const random = Math.random().toString(36).slice(-6);
        return `Test@${random}123`;
    }
    async enterUserPassword() {
        await this.userPassword.fill(this.generateRandomPassword()); //same password will be used for user password and confirm password
        await this.page.waitForTimeout(2000);
    }

    async enterUserConfirmPassword() {
        await this.userConfirmPassword.fill(this.generateRandomPassword()); //same password will be used for user password and confirm password
        await this.page.waitForTimeout(2000);
    }

    async clickUserSaveButton() {
        await this.userSaveButton.click();
        await this.page.waitForTimeout(2000);
    }

}