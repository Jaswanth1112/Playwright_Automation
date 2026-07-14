const {test, expect} = require('@playwright/test');
const { text } = require('node:stream/consumers');


test('shopping', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());
    //css
    // await page.locator('a:has-text("Register here")').click();
    // await page.locator("#firstName").fill("jakie");
    // await page.locator("#lastName").fill("chan");
    // await page.locator("#userEmail").fill("jakiechan3@gmail.com");  
    // await page.locator('[placeholder="enter your number"]').fill("3692581470");
    // await page.locator('select[formcontrolname="occupation"]').selectOption('Engineer');
    // await page.locator('[value="Male"]').click();
    // await page.locator("[placeholder='Passsword']").fill("Jakiechan3@gmail.com");
    // await page.locator("[placeholder='Confirm Passsword']").fill("Jakiechan3@gmail.com");
    // await page.locator('[type="checkbox"]').click();
    // await page.locator('[value="Register"]').click();
    // await page.locator('button:has-text("Login")').click();
    // login 
    await page.getByPlaceholder("email@example.com").fill("jakiechan3@gmail.com");
    await page.getByPlaceholder("enter your passsword").fill("Jakiechan3@gmail.com");
    await page.getByRole("button",{name:'login'}).click(); 
    //playwright to wait
    await page.waitForLoadState('networkidle') ;
    //picking the first element
    //console.log(await page.locator(".card-body b").first().textContent());
    //
    await page.locator(".card-body b").first().waitFor();
    console.log(await page.locator(".card-body b").allTextContents());

});



test('Purchasing a product', async ({page})=>
{
    const products=page.locator(".card-body ");
    const productName = 'ZARA COAT 3';
    const email ='jakiechan3@gmail.com';
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   // console.log(await page.title());
     await page.getByPlaceholder("email@example.com").fill("jakiechan3@gmail.com");
    await page.getByPlaceholder("enter your passsword").fill("Jakiechan3@gmail.com");
    await page.getByRole("button",{name:'login'}).click(); 
    await page.waitForLoadState('networkidle') ;
    await page.locator(".card-body b").first().waitFor();
   
    await page.locator('.card-body').filter({hasText: 'ZARA COAT 3'}).getByRole("button",{name: 'Add to Cart'}).click();


    await page.getByRole('listitem').getByRole("button",{name:'Cart'}).click();
    await page.locator("div li").first().waitFor();
    await expect(page.getByText("ZARA COAT 3")).toBeVisible();
    
    await page.getByRole("button",{name:'Checkout'}).click();
    await page.locator("div:has-text('Credit Card Number') input[type='text']").nth(0).fill('8542 9932 9392 3393');
    await page.locator("div:has-text('Expiry Date') select").nth(0).selectOption('06');
    await page.locator("div:has-text('Expiry Date') select").nth(1).selectOption('31');
    await page.locator("div:has-text('CVV Code ') input").nth(1).fill('098');
    await page.locator("div:has-text('Name on Card  ') input").nth(2).fill('Jakie chan');
    await page.getByPlaceholder('Select Country').pressSequentially('ind');
    //await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });
    await page.getByRole("button",{name:'India'}).nth(1).click();

    await page.getByText('PLACE ORDER ').click();
    await expect(page.getByText("Thankyou for the order. ")).toBeVisible();

});

