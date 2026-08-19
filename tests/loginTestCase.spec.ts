
import { expect, test, type Page } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { Homepage } from '../pages/homepage';

test('Verify OrangeHRM Login', async ({ page }) => {
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.login('Admin', 'admin123');
    await page.waitForTimeout(2000);

    const homepage = new Homepage(page);
    await homepage.verifyHomepage();
});