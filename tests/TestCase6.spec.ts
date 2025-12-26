import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-object-models/Login/LoginPage';
import * as data from '../test_data/employeeData.json';
import * as wrongData from '../test_data/wrongLogin.json';

test('Login Functionality - Test Case 6', async ({ page }) => {
    const login = new LoginPage(page);
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await login.noCredentials();

    await login.wrongUsername(wrongData.username,data.login.password);

    await login.wrongPassword(data.login.username,wrongData.password);

    // Successful login
    await login.login(data.login.username, data.login.password);
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
});