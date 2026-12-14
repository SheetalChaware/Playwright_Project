exports.PlaceOrderPage = class PlaceOrderPage {

    constructor(page) {
        this.page = page;

        
        this.orderModal = page.locator('#orderModal');
        this.total = page.locator('#totalm');          

        
        this.nameInput = page.locator('#name');
        this.countryInput = page.locator('#country');
        this.cityInput = page.locator('#city');
        this.cardInput = page.locator('#card');        
        this.monthInput = page.locator('#month');
        this.yearInput = page.locator('#year');

        
        this.purchaseBtn = page.getByRole('button', { name: 'Purchase' });
        this.closeBtn = this.orderModal.getByRole('button', { name: 'Close' });

        
        this.confirmation = page.locator('.sweet-alert');
        this.confirmOkBtn = page.locator('.sweet-alert .confirm');
    }

    async fillOrderForm({ name, country, city, card, month, year }) {
        await this.nameInput.fill(name);
        await this.countryInput.fill(country);
        await this.cityInput.fill(city);
        await this.cardInput.fill(card);
        await this.monthInput.fill(month);
        await this.yearInput.fill(year);
    }

    async purchase() {
        await this.purchaseBtn.click();
    }

    async close() {
        await this.closeBtn.click();
    }

    async confirmOrder() {
        await this.confirmOkBtn.click();
    }
};