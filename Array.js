let arr1 = [1, 2, 3, 4, 5]

console.log(arr1);
console.log(arr1.length);

console.log(arr1.toString);

arr1.push(100);   // .unshift
console.log(arr1);
arr1.pop(100);    //.shift
console.log(arr1);

let a1 = [1,2,3]
let a2 = [4,5,6]
let a3 = [7,8,9]

/*console.log(a1.concat(a2,a3))
console.log(a1)
console.log(a2)
console.log(a3)*/

let a = [21,44,52,65,24]

/*a.forEach((value, index, arr)=>{
    console.log(value,index,arr)
})

let obj = {
    a: 1,
    b: 2,
    c: 3
}

for(const key in obj){
    if(Object.hasOwnProperty.call(obj,key)){
        const element = obj[key];
        console.log(key, element);
    }
} */


for (const value of a) {
    console.log(value)
}

let arr = [1,2,3,4,5]

let newArr = arr.map((e,index,array)=>{
    return e**2
})
console.log(newArr)

N