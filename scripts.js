
let num1 = "";
let num2 = "";
let op = ""; 
let hasOperator = false;


const display = document.querySelector("#p-disp");
const nums = document.querySelectorAll(".num");
const ops = document.querySelectorAll(".op");
const clear = document.querySelector("#clear");
const equal = document.querySelector("#eq");

function add(a, b){
    return a + b;
}

function subtract(a, b){
    return a - b;
}

function multiply(a, b){
    return a * b;
}

function divide(a, b){
    return b === 0 ? 'Nuh uh! 😉': a / b;
}



function operate(n1, n2, op){

    n1 = Number.parseFloat(n1);
    n2 = Number.parseFloat(n2);

    switch(op){
        case '+':
            return add(n1, n2);
        case '-':
            return subtract(n1, n2);
        case 'x':
            return multiply(n1, n2);
        case '/':
            return divide(n1, n2);
        default:
            return 'Invalid';
    }

}

function updateDisplay(){
    display.textContent = `${num1} ${op} ${num2}`.trim();
}

nums.forEach((button) => {
    button.addEventListener("click", () => {
        const val = button.textContent;
        
        if (val === ".") {
            if (!hasOperator) {
                if (num1 === "") {
                    num1 = "0.";
                } else if (!num1.includes(".")) {
                    num1 += ".";
                }
            } else {
                if (num2 === "") {
                    num2 = "0.";
                } else if (!num2.includes(".")) {
                    num2 += ".";
                }
            }
        } else {
            !hasOperator ? num1 += val : num2 += val;
        }
        updateDisplay();
    });
});


ops.forEach((button) => {
    button.addEventListener("click", () => {
       if (num1 === "") return;

        if (num2 !== "") {
            const result = getFormattedResult(num1, num2, op);
            num1 = result.toString();
            num2 = "";
        }

        op = button.textContent;
        hasOperator = true;
        updateDisplay();

    });
});

equal.addEventListener("click", () => {
    if (num1 !== "" && num2 !== "" && op !== "") {
        const result = getFormattedResult(num1, num2, op);
        display.textContent = result;

        num1 = result.toString();
        num2 = "";
        op = "";
        hasOperator = false;
    }
});

clear.addEventListener("click", () => {
    num1 = "";
    num2 = "";
    op = "";
    hasOperator = false;
    display.textContent = "0";
});

function getFormattedResult(n1, n2, operator) {
    let result = operate(n1, n2, operator);

    if (typeof result === 'string') return result;

    return Number(result.toFixed(2));
}