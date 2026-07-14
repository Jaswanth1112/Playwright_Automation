const {test,expect,request} = require("@playwright/test");//request is used for API
const {APIUtils}=require('./utils/APIUtils');


const loginPayload = {userEmail:"jakiechan3@gmail.com",userPassword:"Jakiechan3@gmail.com"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};
let response;

test.beforeAll( async()=>
{
    const apiContext = await request.newContext();
    const apiutils = new APIUtils(apiContext,loginPayload);
    response=await apiutils.createOrder(orderPayload);

});



test('Purchasing a product', async ({page})=>
{

    await page.addInitScript(value =>{window.localStorage.setItem('token',value);},response.token)
    
    await page.goto("https://rahulshettyacademy.com/client/");

    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows =page.locator('tbody tr');

   for(let i=0;i< await rows.count(); i++)
   {
    const rowOrderID = await rows.nth(i).locator('th').textContent();
    if(response.orderID.includes(rowOrderID))
    {
        await rows.nth(i).locator('button').first().click();
        break;
    }
   }
   const orderIdDetails=await page.locator('.col-text').textContent();
   expect(response.orderID.includes(orderIdDetails)).toBeTruthy();
   console.log(orderIdDetails);


});

