let display = document.getElementById("display");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let shouldResetDisplay = false;

//Display number
function appendNumber(number) {
    if (shouldResetDisplay) {
        display.value = "";
        shouldResetDisplay = false;
    }
    if (number === "." && display.value.split(" ").pop().includes(".")) {
        return;
    }
    display.value +=number;
}

//select operator
function chooseOperator(op) {
    if (display.value === "") return;
    firstNumber = display.value;
    operator = op;

    display.value += " " + op + " ";
    shouldResetDisplay = false;
}

//calculate result 
function calculate() {
    if (operator === "" || shouldResetDisplay) return;
    secondNumber = display.value.split(" ").pop();

    let num1 = Number(firstNumber);
    let num2 = Number(secondNumber);
    let result;

    switch (operator) {
        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":
            if (num2 === 0) {
                display.value = "Cannot divide by 0";
                operator = "";
                shouldResetDisplay = true;
                return;
            }
            result = num1 / num2;
            break;
    }
    display.value = String(Number(result.toPrecision(12)));

    operator = "";
    shouldResetDisplay = true;
}

//clear calculator
function clearDisplay() {
    display.value = "0";
    firstNumber = "";
    secondNumber = "";
    operator = "";
    shouldResetDisplay = false;
}

//delete last digit
function deleteNumber() {
    if (shouldResetDisplay) return;

    display.value = display.value.slice(0, -1);

    if (display.value === "" || display.value === "-") {
        display.value = "0";
    }
}