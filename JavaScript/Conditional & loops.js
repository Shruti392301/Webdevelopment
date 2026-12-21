console.log("Conditional Statement");
/*let age = 34;
if(age>18){
    console.log("You can drive")
}
else if (age==18){
    console.log("You cannot drive");
}
else{
    console.log("you cannont drive");
}
*/
console.log("loops");
let a=1;
for(let i=0; i<100; i++){
    console.log(a+i);
}

let obj = {
    name: "Shruti gaikwad",
    role: "data science",
    company: "Code with harry"
}
for (const key in obj){
    const element = obj[key];
    console.log(key, element);
}

for(const c of "harry"){
    console.log(c);
}

let i = 1;
while (i > 5) {
    console.log(i);
    i++;
}

i=1;
do{
    console.log(i);
    i++;
}while(i<6);


