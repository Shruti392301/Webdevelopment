//  The Array Filterer:
//     You are building a search feature for your e-commerce site. Write a function named filterProducts that takes an array of product objects and a filter criterion. The function should return a new array containing only the products that match the filter criterion.

function filterProducts(products,criterion){
   let result = products.filter((product) => {
      return product.category === criterion;
   });
   return result;
}

let products = [
   {name: "Laptop", category: "Electronics",price: 50000},
   {name: "Mobile", category: "Electronics",price: 20000},
   {name: "Shoes", category: "Fashion",price: 2000},
   {name: "Watch", category: "Fashion",price: 15000}, 
]

let filteredProducts = filterProducts(products, "Electronics");
console.log(filteredProducts)

