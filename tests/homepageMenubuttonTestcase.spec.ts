

import { expect, test, type Page } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { Homepage } from '../pages/homepage';

test('Verify OrangeHRM Login', async ({ page }) => {

      const login = new LoginPage(page);
        await login.gotoLoginPage();
        await login.login('Admin', 'admin123');
    
        const homepage = new Homepage(page);
        await homepage.verifyHomepage();
        await homepage.menuButtons('Admin');
        await homepage.menuButtons('PIM');
        await homepage.menuButtons('Leave');
        await homepage.menuButtons('Time');
        await homepage.menuButtons('Recruitment');
        await homepage.menuButtons('My Info');
        await homepage.menuButtons('Performance');
        await homepage.menuButtons('Dashboard');
        await homepage.menuButtons('Directory');
        await homepage.menuButtons('Maintenance');
        await homepage.menuButtons('Buzz');
        
});