# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ClientApp.spec.js >> shopping
- Location: tests\ClientApp.spec.js:7:1

# Error details

```
ReferenceError: LoginPage is not defined
```

# Test source

```ts
  1  | const {test, expect} = require('@playwright/test');
  2  | const { text } = require('node:stream/consumers');
  3  | const {POManager} = require('../pageobjects/POManager');
  4  | 
  5  | 
  6  | 
  7  | test('shopping', async ({page})=>
  8  | {
  9  |     
  10 |     const username ='jakiechan3@gmail.com';
  11 |     const password ='Jakiechan3@gmail.com';
> 12 |     const loginPage =new LoginPage(page);
     |                      ^ ReferenceError: LoginPage is not defined
  13 |     loginPage.goTo();
  14 |     loginPage.validLogin(username,password);
  15 | 
  16 | });
  17 | 
  18 | 
  19 | 
  20 | test('Purchasing a product', async ({page})=>
  21 | {
  22 |     const products=page.locator(".card-body ");
  23 |     const productName = 'ZARA COAT 3';
  24 |     const username ='jakiechan3@gmail.com';
  25 |     const password ='Jakiechan3@gmail.com';
  26 |     const poManager = new POManager(page);
  27 | 
  28 |     const loginPage =poManager.getLoginPage();
  29 |     await loginPage.goTo();
  30 |     await loginPage.validLogin(username,password);
  31 |    
  32 |     const dashboardPage = poManager.getDashboardPage();
  33 |     await dashboardPage.searchProductAddCart(productName);
  34 |     await dashboardPage.navigateToCart();
  35 | 
  36 |     const myCartPage = poManager.getMyCartPage();
  37 |     await myCartPage.checkOut(productName);
  38 | 
  39 |     const paymentPage = poManager.getPaymentPage();
  40 |     await paymentPage.placeOrder();
  41 | 
  42 |     
  43 |     await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');
  44 |     const orderID = await page.locator('.em-spacer-1 .ng-star-inserted ').textContent();
  45 |     console.log(orderID);
  46 | 
  47 |     await page.locator("button[routerlink*='myorders']").click();
  48 |     await page.locator("tbody").waitFor();
  49 |     //const rows =page.locator('tbody ts');
  50 |     const rows =page.locator('tbody tr');
  51 | 
  52 |    for(let i=0;i< await rows.count(); i++)
  53 |    {
  54 |     const rowOrderID = await rows.nth(i).locator('th').textContent();
  55 |     if(orderID.includes(rowOrderID))
  56 |     {
  57 |         await rows.nth(i).locator('button').first().click();
  58 |         break;
  59 |     }
  60 |    }
  61 |    const orderIdDetails=await page.locator('.col-text').textContent();
  62 |    expect(orderID.includes(orderIdDetails)).toBeTruthy();
  63 |    console.log(orderIdDetails);
  64 | 
  65 | 
  66 | });
  67 | 
  68 | 
```