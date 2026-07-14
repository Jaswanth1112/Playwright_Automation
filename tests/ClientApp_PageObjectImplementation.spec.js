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
    await page.locator('#userEmail').fill("jakiechan3@gmail.com");
    await page.locator("#userPassword").fill("Jakiechan3@gmail.com");
    await page.locator("#login").click(); 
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
    await page.locator('#userEmail').fill("jakiechan3@gmail.com");
    await page.locator("#userPassword").fill("Jakiechan3@gmail.com");
    await page.locator("#login").click(); 
    await page.waitForLoadState('networkidle') ;
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();
   // console.log(titles);
    const count = await products.count();
    console.log(count);
    for(let i=0; i<count; ++i)
    {
        if(await products.nth(i).locator('b').textContent()=== productName)
        {
            await products.nth(i).locator('text= Add To Cart').click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool=await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    console.log(bool);
    await page.locator('text=Checkout').click();
    await page.locator("div:has-text('Credit Card Number') input[type='text']").nth(0).fill('8542 9932 9392 3393');
    await page.locator("div:has-text('Expiry Date') select").nth(0).selectOption('06');
    await page.locator("div:has-text('Expiry Date') select").nth(1).selectOption('31');
    await page.locator("div:has-text('CVV Code ') input").nth(1).fill('098');
    await page.locator("div:has-text('Name on Card  ') input").nth(2).fill('Jakie chan');
    await page.locator('[placeholder="Select Country"]').pressSequentially('ind');
    //await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });
    const dropdown=await page.locator('.ta-results');
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator('button').count();
    for(let i=0;i<optionsCount;i++ )
    {
        const text = await dropdown.locator('button').nth(i).textContent();
        if(text === ' India')
        {
            await dropdown.locator('button').nth(i).click();
            break;
        }
    }
    await expect(page.locator('.user__name  label')).toHaveText(email);
    await page.locator('.action__submit ').click();
    await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');
    const orderID = await page.locator('.em-spacer-1 .ng-star-inserted ').textContent();
    console.log(orderID);

    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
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

