const fs = require('fs');

console.log("starting");

fs.writeFile("Shruti.txt", "Hello Shruti", () =>{
    console.log("Done")
    fs.readFile("Shruti.txt", (error, data)=>{
        console.log(error, data.toString())
    })
})
fs.appendFile("Shruti.txt", "Shruti is a good girl", (error, data)=>{
    console.log(error, data)
})

console.log("ending")