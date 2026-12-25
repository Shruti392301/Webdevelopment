
//  The Shopping Cart Totalizer:
//     You are working on an e-commerce website, and you need to calculate the total cost of items in the shopping cart. Implement a function named calculateTotal that takes an array of products with prices and quantities and returns the total cost.


function calculateTotal(products) {
   let total = products.reduce((sum, product)=>{
      return sum+(product.price * product.quantity);
   }, 0);
   return total;
}

let products = [
    { name: "Laptop", price: 50000, quantity: 1 },
    { name: "Mobile", price: 20000, quantity: 2 },
    { name: "Headphones", price: 2000, quantity: 3 }
];

let totalCost = calculateTotal(products);

console.log("total Cost: "+ totalCost);