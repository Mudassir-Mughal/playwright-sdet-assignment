import { test } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage.js';
import { InventoryPage } from '../../pages/InventoryPage.js';
import { CartPage } from '../../pages/CartPage.js';
import { CheckoutPage }  from '../../pages/CheckoutPage.js';
import { userData } from '../../test-data/userData.js';

test('User places an order successfully', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.gotoLoginPage();

    await loginPage.login(
        userData.username,
        userData.password
    );

    await inventoryPage.addProductToCart();

    await inventoryPage.openCart();

    await cartPage.verifyProductInCart(
        'Sauce Labs Backpack'
    );

    await cartPage.clickCheckout();

    await checkoutPage.fillCheckoutInfo(
        'Mudassir',
        'Mughal',
        '46000'
    );

    await checkoutPage.continueCheckout();

    await checkoutPage.finishOrder();

    await checkoutPage.verifyOrderSuccess();
});