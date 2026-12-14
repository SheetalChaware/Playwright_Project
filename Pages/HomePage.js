const { expect } = require('@playwright/test');

exports.HomePage = class HomePage {

    constructor(page) {
        this.page = page;
        this.addToCartbtn = '//a[normalize-space()="Add to cart"]';
        this.cart = '#cartur';
    }

    async addProductToCart(productName) {
        await this.page.getByRole('link', { name: productName, exact: true }).click();

        const dialogPromise = this.page.waitForEvent('dialog');
        await this.page.locator(this.addToCartbtn).click();
        const dialog = await dialogPromise;
        expect(dialog.message()).toContain('added');
        await dialog.accept();
    }

    async gotoCart() {
        await this.page.locator(this.cart).click();
    }
};