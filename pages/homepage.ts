

import {expect, Page} from '@playwright/test';

export class Homepage {
    page: Page;
    homepageName: import("playwright-core").Locator;
    menuButtonList: import("playwright-core").Locator;

    constructor(page: Page) {
        this.page = page;
        this.homepageName = page.locator("//h6[normalize-space()='Dashboard']");
        this.menuButtonList = page.locator("ul[class='oxd-main-menu'] li");
    }

    async verifyHomepage() {
        await this.homepageName.isVisible();
        expect(this.page.url()).toBe('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    }

    // async menuButtons(menuname: any) {
    //     const menuButtons = await this.menuButtonList.allTextContents();
    //     for (const button of menuButtons) {
    //         if(menuname == button.textContent) {
    //             await button.click();
    //             break;
    //         }
    //     }
    // }

    async menuButtons(menuName: string) {
    const menuButtons = this.menuButtonList;

    const count = await menuButtons.count();

    for (let i = 0; i < count; i++) {
        const button = menuButtons.nth(i);
        const text = await button.textContent();

        if (text?.trim() === menuName) {
            await button.click();
            await this.page.waitForTimeout(2000);
            break;
            
        }
        console.log(`Menu button ${i + 1}: ${text?.trim()}`);
        expect(menuButtons).toBeDefined();
    // await this.page.waitForTimeout(2000);
    }

}
}