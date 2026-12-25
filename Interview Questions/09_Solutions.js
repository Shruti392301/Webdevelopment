// The Asynchronous Shopper:
//    Imagine you are building an online shopping application. Write an asynchronous function called placeOrder that simulates placing an order and returns a promise. The promise should resolve with an order confirmation message after a random delay.

async function placeOrder() {
   return new Promise((resolve) => {
      let delay = Math.floor(Math.random() * 3000) + 1000;
      setTimeout(() => {
         resolve("Order placed successfully! Your order is confirmed");
      },delay);
   });
}

placeOrder().then((message)=>{
   console.log(message);
})