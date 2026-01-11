window.addEventListener("DOMContentLoaded", () => {
    const input = document.querySelector("input");
    const equalsBtn = document.querySelector('input[value="="]');
    const keys = document.querySelector(".keys");

    let userEnter;
    input.value = "0";
    equalsBtn.disabled = true;
    let isPoint = false;
    let isEnter = true;
    let memory = "0";

    keys.addEventListener("click", (e) => {
        if (e.target.tagName !== "INPUT") return;

        const value = e.target.value;

        if (!isNaN(value)) handleNumber(value);
        else if (value === ".") handlePoint();
        else if (["+", "-", "*", "/"].includes(value)) handleOperator(value);
        else if (value === "=") handleEquals();
        else if (value === "C") handleClear();
        else handleMemory(value);

    })

    function handleMemory (action) {
        if (action === "mrc") {
            input.value = memory;
            memory = "0";
            return;
        }

        memory.startsWith("-")? memory = "0" + memory: "";
        if (action === "m+") {
            memory = (calculate(memory + "+" + input.value)).toString();
        } else {
            memory = memory === "0"? memory = "-" + input.value: (calculate(memory + "-" + input.value)).toString();
        }
    }

    function handleOperator(operator) {
        userEnter += input.value + operator;
        input.value = "0";
        equalsBtn.disabled = false;
        isPoint = false;
        isEnter = true;
    }

    function handleEquals() {
        userEnter += input.value;
        input.value = calculate(userEnter);
        isPoint = false;
        userEnter = "";
        isEnter = false;
    }

    function calculate(expr) {
        let result;
        const tokens = expr.match(/\d+(\.\d+)?|[+\-*/]/g);

        for (let i = 0; i < tokens.length; i++) {
            if (tokens[i] === "*" || tokens[i] === "/") {
                const a = +tokens[i - 1];
                const b = +tokens[i + 1];
                const res = tokens[i] === "*" ? a * b : a / b;

                tokens.splice(i - 1, 3, res);
                i--;
            }
        }

        // потім + -
        result = +tokens[0];
        for (let i = 1; i < tokens.length; i += 2) {
            const op = tokens[i];
            const num = +tokens[i + 1];

            result = op === "+" ? result + num : result - num;
        }

        return result;
    }

    function handleNumber (num){
        if (!isEnter && input.value.length >= 18) return;
        
        if (num == "0"){
            input.value !== "0"?  input.value += "0": "";
        } else {
            input.value !== "0"? input.value += num: input.value = num;
        }
    }

    function handleClear () {
        input.value = "0";
        equalsBtn.disabled = true;
        userEnter = "";
        isEnter = true;
    }

    function handlePoint () {
        if (!isPoint && isEnter) {
            input.value += ".";
            isPoint = true;
        }
    }
})