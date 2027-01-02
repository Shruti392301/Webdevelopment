import fs from "fs/promises";

let a = await fs.readFile("harray.txt")

let b = await fs.writeFile("Shruti.txt", "\n\n\n\n\n\n\n\n\n\n\nHello Shruti")

console.log(a.toString(), b);
console