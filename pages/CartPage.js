import { expect } from '@playwright/test';

export class CartPage {

    constructor(page) {
        this.page = page;

        this.productName = page.locator('.inventory_item_name');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    async verifyProductInCart(expectedProduct) {
        await expect(this.productName).toHaveText(expectedProduct);
    }

    async clickCheckout() {
        await this.checkoutButton.click();
    }
}