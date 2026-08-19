

import { expect, test, type Page } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { Homepage } from '../pages/homepage';
import { AdminPage } from '../pages/adminPage';

test('Verify OrangeHRM Login', async ({ page }) => {

     const login = new LoginPage(page);
        await login.gotoLoginPage();
        await login.login('Admin', 'admin123');
    
        const homepage = new Homepage(page);
        await homepage.verifyHomepage();
        await homepage.menuButtons('Admin'); // Navigate to the Admin menu
        
        const adminPage = new AdminPage(page);
        await adminPage.clickAddNewAdminButton();
        await adminPage.clickUserRoleDropdownIcon('Admin');  // Call the method with the desired dropdown value
        await adminPage.clickStatusDropdownIcon('Enabled');  // Call the method with the desired dropdown value
        await adminPage.enterEmployeeName();
        await adminPage.enterUsername();
        await adminPage.enterUserPassword();
        await adminPage.enterUserConfirmPassword();
        await adminPage.clickUserSaveButton();

})