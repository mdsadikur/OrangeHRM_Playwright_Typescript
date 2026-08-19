
import { expect, Page } from "@playwright/test";

export class AdminPage {
    page: Page;
    addNewAdminButton: import("playwright-core").Locator;
    adduserName: import("playwright-core").Locator;
    dropdownicons: import("playwright-core").Locator;
    dropdownValues: import("playwright-core").Locator;

    constructor(page: Page) {
        this.page = page;
        this.addNewAdminButton = page.locator("//button[normalize-space()='Add']");
        this.adduserName = page.locator("//h6[normalize-space()='Add User']");
        this.dropdownicons = page.locator("form i");
        this. dropdownValues = page.locator("div[role=listbox] span");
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
}