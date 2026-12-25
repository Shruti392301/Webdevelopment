// The Password Validator:
//    You are building a password validation feature. Create a function that checks if a given password meets the following criteria: at least 8 characters long, contains both uppercase and lowercase letters, and includes at least one digit.


function validatePassword(password){
    if(password.length>=8 && password !== password.toLowerCase() && password !== password.toUpperCase() && /[0-9]/.test(password)){
        return "valid password";
    }
    else {
        return "invalid Password";
    }
}

console.log(validatePassword("Hello123"));
console.log(validatePassword("hello123"));
console.log(validatePassword("HELLO123"));