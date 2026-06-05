import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { userData } from '../../test-data/userData.js';

test('User logs in successfully', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.gotoLoginPage();

    await loginPage.login(
    userData.username,
    userData.password
);

    await expect(page).toHaveURL(/inventory/);
});