const { expect } = require('@playwright/test');
class MyCartPage
{
    constructor(page)
    {
        this.page = page;
        this.checkoutbutton = page.locator('text=Checkout');

    }

    async checkOut(productName)
    {
            await this.page.locator("div li").first().waitFor();
            await expect( this.page.locator(`h3:has-text("${productName}")`)).toBeVisible();
            await this.checkoutbutton.click();
    }
}
module.exports ={MyCartPage};