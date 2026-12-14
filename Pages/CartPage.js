exports.CartPage=class CartPage{

    constructor(page){
       this.page=page; 
       this.noOfProducts='//tbody[@id="tbodyid"]/tr/td[2]'

       this.rows = page.locator('#tbodyid tr');                                  
        this.placeOrderBtn = page.getByRole('button', { name: 'Place Order' });   
    }

    

async checkProductInCart(productName){
    await this.page.waitForSelector(this.noOfProducts); 
    const productsInCart=await this.page.$$(this.noOfProducts)
    for(const product of productsInCart){
       // console.log(await product.textContent())
        if(productName===await product.textContent()){
            return true;
            
        }
    }
}
row(productName) {
        return this.rows.filter({ hasText: productName });
    }

    async deleteProduct(productName) {
        await this.row(productName).first().getByText('Delete').click();
    }

    async clickPlaceOrder() {
        await this.placeOrderBtn.click();
    }

}
