
let num1 = "";
let num2 = "";
let op = ""; 
let hasOperator = false;


const display = document.querySelector("#p-disp");
const nums = document.querySelectorAll(".num");
const ops = document.querySelectorAll(".op");
const clear = document.querySelector("#clear");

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
    return b === 0 ? 'ERROR Division by 0': a / b;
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
        
        if (!hasOperator) {
            if (val === "." && num1.includes(".")) return;
            num1 += val;
        } else {
            if (val === "." && num2.includes(".")) return;
            num2 += val;
        }
        updateDisplay();
    });
});


ops.forEach((button) => {
    button.addEventListener("click", () => {
        op = button.textContent;
        updateDisplay();
        if(num1 === ''){
            return;
        }
        else{
            hasOperator = true;
            let result;
            if(button.textContent === '='){
                result = operate(num2, num1, op);
                display.textContent = result;
            }
        }
       

    });
});


clear.addEventListener("click", () => {
    num1 = "";
    num2 = "";
    op = "";
    hasOperator = false;
    display.textContent = "0";
});