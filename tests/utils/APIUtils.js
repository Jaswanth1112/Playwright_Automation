class APIUtils
{

    constructor(apiContext,loginPayload)
    {
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }

    async getToken()
    {
        const loginRespone =await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
               {data:this.loginPayload}
            )
            const loginResponseJson=await loginRespone.json();
            const token= loginResponseJson.token;
            console.log(token);
            return token
    }

    async createOrder(orderPayload)
    {
        let response ={};
        response.token = await this.getToken();
        const OrderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                {
                    data:orderPayload,
                    headers:{
                        'Authorization' :response.token,
                        'content-type' :'application/json'
                    },
                }
            )
            
            const orderResponseJson = await OrderResponse.json();
            const orderID = orderResponseJson.orders[0];
            response.orderID = orderID;
            console.log(orderResponseJson);
            return response;
    }




}
module.exports = { APIUtils };