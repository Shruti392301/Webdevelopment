class Animal{
    constructor(){
        this.name = name 
        console.log("Object is created...")
    }
    eats(){
        console.log("eats")
    }
    jumps(){
        console.log("jump")
    }
}

class Lion extends Animal {
    
}

let a = new Animal("Bunny")
console.log(a);
let l = new Lion("Shera")
console.log(l);

