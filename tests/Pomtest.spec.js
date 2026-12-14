import{test,expect} from '@playwright/test';
import{LoginPage} from '../Pages/LoginPage';
import { HomePage } from '../Pages/HomePage';
import { CartPage } from '../Pages/CartPage';
import { PlaceOrderPage } from '../Pages/PlaceOrderPage';


let cart;
let placeOrder;

test.beforeEach('test',async({page})=>{

    //Login
const login=new LoginPage(page);
await login.gotoLoginPage();

await login.login('sheetalchaware','Sheetal@1234');
//await page.waitForTimeout(3000)


//Home
const home=new HomePage(page)
await home.addProductToCart("Nexus 6")
//await page.waitForTimeout(3000)
await home.gotoCart();

//cart
 cart=new CartPage(page)
//await page.waitForTimeout(3000)
placeOrder=new PlaceOrderPage(page)

const status=await cart.checkProductInCart('Nexus 6')
expect(status).toBe(true);
})

test('delete product from cart', async () => {
    await expect(cart.row('Nexus 6').first()).toBeVisible();
    const before = await cart.row('Nexus 6').count();

    await cart.deleteProduct('Nexus 6');

    await expect(cart.row('Nexus 6')).toHaveCount(before - 1, { timeout: 15000 });
});
//PlaceOrder

    test('place order and purchase', async () => {
    await expect(cart.row('Nexus 6').first()).toBeVisible();

    await cart.clickPlaceOrder();
    await expect(placeOrder.orderModal).toBeVisible();

    await placeOrder.fillOrderForm({
        name: 'Sheetal',
        country: 'India',
        city: 'Pune',
        card: '4111111111111111',
        month: '12',
        year: '2026'
    });
    await placeOrder.purchase();

    await expect(placeOrder.confirmation).toContainText('Thank you for your purchase!');
    await placeOrder.confirmOrder();
});





