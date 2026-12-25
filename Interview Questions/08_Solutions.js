// Async Array Mapping:
//    Write an asynchronous function that takes an array of numbers and returns a new array of Promises where each number is multiplied by 2 after a delay of 500 milliseconds.

async function doubleNumbers(arr){
   let result = arr.map((num) => {
      return new Promise((resolve)=> {
         setTimeout(()=> {
            resolve(num*2);
         }, 500);
      });
   });
   return result;
}
let arr = [1,2,3,4,5];

doubleNumbers(arr).then(async(promises)=>{
   let finalResult = await Promise.all(promises);
   console.log(finalResult);
})