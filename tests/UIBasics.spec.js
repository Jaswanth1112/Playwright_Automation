const {test, expect} = require('@playwright/test');
const { text } = require('node:stream/consumers');


test('Browser Context-Validating Error Login', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    //css
    await page.locator('#username').fill("rahulshettyacademi");
    await page.locator("[name='password']").fill("Learning@830$3mK2");
    await page.locator("#signInBtn").click();
    //wait until
    console.log(await page.locator('[style*="block"]').textContent());
    await expect(page.locator('[style*="block"]')).toContainText("Incorrect");
    //providing accurate username and password
    await page.locator('#username').fill("");
    await page.locator("[name='password']").fill("");
    await page.locator('#username').fill("rahulshettyacademy");
    await page.locator("[name='password']").fill("Learning@830$3mK2");
    await page.locator("#signInBtn").click();
    //to get the first element-nth(0)
    //to get the first element-first()
    console.log(await page.locator(".card-body a").first().textContent());
    console.log(await page.locator(".card-body a").nth(1).textContent());
    //to grab all the cardtitles
    console.log(await page.locator(".card-body a").allTextContents());

});


test('UI_Controls', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    //css
    await page.locator('#username').fill("rahulshettyacademi");
    await page.locator("[name='password']").fill("Learning@830$3mK2");
    await page.locator("select.form-control").selectOption("Consultant");
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    //assertion
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    await page.locator("#signInBtn").click();
    await expect(page.locator("[href*='documents-request']")).toHaveAttribute("class","blinkingText");
   
});



test('child window handling', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#username');
    const documentlink = page.locator("[href*='documents-request']");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    const [newPage] = await Promise.all(
    [
        context.waitForEvent('page'), //listen for any new page
        documentlink.click(),

    ] )//new page is opened
    const text =await newPage.locator('.red').textContent();
    console.log(text);
    //const mail=await newPage.locator('[href="mailto:mentor@rahulshettyacademy.com"]').textContent();
    //console.log(mail);
    const arraytext= text.split("@");
    const domain = arraytext[1].split(' ')[0];
    //console.log(domain);
    await page.locator('#username').fill(domain);
    console.log(await page.locator('#username').inputValue());

    
});




