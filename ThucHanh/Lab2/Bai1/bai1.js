


function caculate() {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const operator = document.getElementById("operator").value;
    const result = document.getElementById("result");

    if (isNaN(num1) || isNaN(num2)) {
        result.innerText = "Vui lòng nhập số";
        return;
    }
    switch (operator) {
        case "+":
            result.innerText = (num1 + num2)
            break;
        case "-":
            result.innerText = (num1 - num2)
            break;
        case "*":
            result.innerText = (num1 * num2)
            break;
        case "/":
            if (num2 == 0) {
                result.innerText = "Không thể chia cho 0";
            } else {
                result.innerText = (num1 / num2);
            }
            break;
    }
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        caculate();
    }
})