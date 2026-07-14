const {LoginPage} = require('./LoginPage');
const {DashboardPage} = require('./DashboardPage');
const {MyCartPage} = require('./MyCartPage');
const {PaymentPage} = require('./PaymentPage');
class POManager
{
    constructor(page)
    {
        this.page=page;
        this.loginPage =new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.myCartPage = new MyCartPage(this.page);
        this.paymentPage = new PaymentPage(this.page);  

    }

    getLoginPage()
    {
        return this.loginPage;
    }

    getDashboardPage()
    {
        return this.dashboardPage;
    }

    getMyCartPage()
    {
        return this.myCartPage;
    }

    getPaymentPage()
    {
        return this.paymentPage;
    }
}
module.exports = {POManager};