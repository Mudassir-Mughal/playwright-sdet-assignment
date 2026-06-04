export class InventoryPage {

    constructor(page){
        this.page = page;

        this.addToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
    }

    async addProductToCart(){
        await this.addToCartButton.click();
    }

    async openCart(){
        await this.cartIcon.click();
    }
}
