"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function sum() {
    // reference input / output controls in DOM using strong typing
    const xInput = document.getElementById("x");
    const yInput = document.getElementById("y");
    const resultElement = document.getElementById("result");
    // get inputs and do type checking
    const x = parseFloat(xInput.value);
    const y = parseFloat(yInput.value);
    // if valid numbers, add and display result
    if (isNaN(x) || isNaN(y)) {
        resultElement.textContent = "Please enter valid numbers";
    }
    else {
        resultElement.textContent = `Result: ${x + y}`;
    }
}
//# sourceMappingURL=sum.js.map