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


let num1, num2, op, ans;

let display = document.querySelector("#display");

function operate(n1, n2, op){
    switch(op){
        case '+':
            return add(n1, n2);
        case '-':
            return subtract(n1, n2);
        case 'X':
            return multiply(n1, n2);
        case '/':
            return divide(n1, n2);
        default:
            return 'Invalid';
    }

}

function getNum(){
    let nums = document.querySelectorAll(".num")

    nums.forEach((button) => {
        button.addEventListener("click", () => {
            return Number.parseFloat(button.textContent);
        })
    })
}

function getOp(){
    let ops = document.querySelectorAll(".op")

    ops.forEach((button) => {
        button.addEventListener("click", () => {
            return button.textContent;
        })
    })
}



