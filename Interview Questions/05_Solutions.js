// The Sum Selector:
//    You are working on a function that should sum all numbers in an array until it encounters a negative number. Write a function that performs this summation.
function sumNumbers(arr){
   let sum=0;
   for(let i=0; i< arr.length; i++){
      if(arr[i]<0){
         break;
      }
      sum = sum+arr[i];
   }
   return sum;
}
let arr = [10, 20, 30, -5, 40, 50];

console.log(sumNumbers(arr));
