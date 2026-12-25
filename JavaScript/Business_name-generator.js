
console.log("Business Name Generator");

// Function to generate a random adjective
function adjective() {
    let random = Math.floor(Math.random() * 3);

    if (random == 0) {
        return "Crazy";
    } 
    else if (random == 1) {
        return "Amazing";
    } 
    else {
        return "Fire";
    }
}

// Function to generate a random shop name
function shopName() {
    let random = Math.floor(Math.random() * 3);

    if (random == 0) {
        return "Engine";
    } 
    else if (random == 1) {
        return "Foods";
    } 
    else {
        return "Garments";
    }
}

// Function to generate another random word
function anotherWord() {
    let random = Math.floor(Math.random() * 3);

    if (random == 0) {
        return "Bros";
    } 
    else if (random == 1) {
        return "Limited";
    } 
    else {
        return "Hub";
    }
}

// Combine all three words
let businessName = adjective() + " " + shopName() + " " + anotherWord();

// Display the final business name
console.log("Your Business Name: " + businessName);
