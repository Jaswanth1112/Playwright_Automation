const { expect } = require('@playwright/test');
class PaymentPage
{
    constructor(page)
    {
        this.page = page;
        this.creditCardNumber = page.locator("div:has-text('Credit Card Number') input[type='text']");
        this.expiryDate = page.locator("div:has-text('Expiry Date') select");
        this.cvvCode = page.locator("div:has-text('CVV Code ') input");
        this.nameOnCard = page.locator("div:has-text('Name on Card  ') input");
        this.selectCountry = page.locator('[placeholder="Select Country"]');
        this.placeOrderbutton = page.locator('.action__submit ');
    }

    async placeOrder()
    {
            
            await this.creditCardNumber.nth(0).fill('8542 9932 9392 3393');
            await this.expiryDate.nth(0).selectOption('06');
            await this.expiryDate.nth(1).selectOption('31');
            await this.cvvCode.nth(1).fill('098');
            await this.nameOnCard.nth(2).fill('Jakie chan');
            await this.selectCountry.pressSequentially('ind');
            //await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });
            const dropdown=await this.page.locator('.ta-results');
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
            await this.placeOrderbutton.click();

    }
}
module.exports={PaymentPage};