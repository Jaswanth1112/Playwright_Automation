const {test, expect} = require('@playwright/test');
const { text } = require('node:stream/consumers');
const {POManager} = require('../pageobjects/POManager');



test('shopping', async ({page})=>
{
    
    const username ='jakiechan3@gmail.com';
    const password ='Jakiechan3@gmail.com';
    const loginPage =new LoginPage(page);
    loginPage.goTo();
    loginPage.validLogin(username,password);

});



test('Purchasing a product', async ({page})=>
{
    const products=page.locator(".card-body ");
    const productName = 'ZARA COAT 3';
    const username ='jakiechan3@gmail.com';
    const password ='Jakiechan3@gmail.com';
    const poManager = new POManager(page);

    const loginPage =poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(username,password);
   
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(productName);
    await dashboardPage.navigateToCart();

    const myCartPage = poManager.getMyCartPage();
    await myCartPage.checkOut(productName);

    const paymentPage = poManager.getPaymentPage();
    await paymentPage.placeOrder();

    
    await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');
    const orderID = await page.locator('.em-spacer-1 .ng-star-inserted ').textContent();
    console.log(orderID);

    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    //const rows =page.locator('tbody ts');
    const rows =page.locator('tbody tr');

   for(let i=0;i< await rows.count(); i++)
   {
    const rowOrderID = await rows.nth(i).locator('th').textContent();
    if(orderID.includes(rowOrderID))
    {
        await rows.nth(i).locator('button').first().click();
        break;
    }
   }
   const orderIdDetails=await page.locator('.col-text').textContent();
   expect(orderID.includes(orderIdDetails)).toBeTruthy();
   console.log(orderIdDetails);


});

