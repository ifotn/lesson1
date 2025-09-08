function sum(): void {
    // reference input / output controls in DOM using strong typing
    const xInput = document.getElementById("x") as HTMLInputElement;
    const yInput = document.getElementById("y") as HTMLInputElement;
    const resultElement = document.getElementById("result") as HTMLSpanElement;

    // get inputs and do type checking
    const x: number = parseFloat(xInput.value);
    const y: number = parseFloat(yInput.value);

    // if valid numbers, add and display result
    if (isNaN(x) || isNaN(y)) {
        resultElement.textContent = "Please enter valid numbers";
    }
    else {
        resultElement.textContent = `Result: ${x + y}`;
    }
}