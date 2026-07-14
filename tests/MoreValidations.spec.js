const {test,expect} = require("@playwright/test");

test("Popup validation",async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://www.google.com/");
    // await page.goBack();
    // await page.goForward();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden;
    // await page.pause();
    //to handle dialog/Popup
    page.on("dialog",dialog => dialog.accept());
    // page.on("dialog",dialog => dialog.dismiss());
    await page.locator("#confirmbtn").click();
    await page.locator("#mousehover").hover();

    //iframe
    const framespage = page.frameLocator("#courses-iframe");
    await framespage.locator('li a[href="lifetime-access"]:visible').click();
    //when there are two elements for a locator and one is hidden and one is visble 
    //we use : visible
    const textCheck = await framespage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);

})

test("Screenshot & Visual comparision ",async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path: 'partialscreenshot.png'})
    await page.locator("#hide-textbox").click();
    await page.screenshot({path: 'screenshot.png'})
    await expect(page.locator("#displayed-text")).toBeHidden;


}); 

// visual testing
//Visual testing in Playwright is used to detect unexpected UI changes by comparing screenshots against a previously approved "baseline" image.

test('visual testing', async({page})=>
{
    await page.goto("https://www.flightaware.com/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');

})