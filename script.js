class Calculator {
  constructor(previousOperationTextElement, currentOperationTextElement) {
    this.previousOperationTextElement = previousOperationTextElement;
    this.currentOperationTextElement = currentOperationTextElement;
    this.clear();
  }

  clear() {
    this.currentOperation = "";
    this.previousOperation = "";
    this.op = undefined; //the operation is set to undefined
    this.justComputed = false;
  }

  delete() {
    if (this.currentOperation === "Error") {
      this.clear();
      return;
    }
    this.justComputed = false;
    this.currentOperation = this.currentOperation.toString().slice(0, -1);
  }

  appendNumber(number) {
    if (this.justComputed) {
      this.currentOperation = "";
      this.justComputed = false;
    }
    if (number === "." && this.currentOperation.includes(".")) return;
    if (this.currentOperation === "0" && number !== ".") {
      this.currentOperation = number.toString();
      return;
    }
    this.currentOperation =
      this.currentOperation.toString() + number.toString();
  }

  chooseOperation(operation) {
    if (this.currentOperation === "" || this.currentOperation === "Error")
      return;
    if (this.previousOperation !== "") {
      this.compute();
      if (this.currentOperation === "Error") return;
    }
    this.op = operation;
    this.previousOperation = this.currentOperation;
    this.currentOperation = "";
    this.justComputed = false;
  }

  compute() {
    let computation;
    const prev = parseFloat(this.previousOperation);
    const current = parseFloat(this.currentOperation);
    if (isNaN(prev) || isNaN(current)) return;
    switch (this.op) {
      case "+":
        computation = prev + current;
        break;
      case "-":
        computation = prev - current;
        break;
      case "×":
        computation = prev * current;
        break;
      case "÷":
        computation = current === 0 ? "Error" : prev / current;
        break;
      default:
        return;
    }

    this.currentOperation = computation;
    this.op = undefined;
    this.previousOperation = "";
    this.justComputed = computation !== "Error";
  }

  getDisplayNumber(number) {
    if (number === "Error") return "Error";
    const stringNum = number.toString();
    if (stringNum === "") return "";
    const integerDigits = parseFloat(stringNum.split(".")[0]);
    const decimalDigits = stringNum.split(".")[1];
    let integerDisplay;
    if (isNaN(integerDigits)) {
      integerDisplay = "";
    } else if (!Number.isFinite(integerDigits)) {
      return "Error";
    } else {
      integerDisplay = integerDigits.toLocaleString("en", {
        maximumFractionDigits: 0,
      });
    }
    if (decimalDigits != null) {
      return `${integerDisplay}.${decimalDigits}`;
    } else {
      return integerDisplay;
    }
  }

  updateDisplay() {
    this.currentOperationTextElement.innerText = this.getDisplayNumber(
      this.currentOperation,
    );
    if (this.op != null) {
      this.previousOperationTextElement.innerText = `${this.getDisplayNumber(this.previousOperation)} ${this.op}`;
    } else {
      this.previousOperationTextElement.innerText = "";
    }
  }
}

const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operation]");
const equalsButton = document.querySelector("[data-equals]");
const deleteButton = document.querySelector("[data-delete]");
const allClearButton = document.querySelector("[data-all-clear]");
const previousOperationTextElement = document.querySelector(
  "[data-previous-operation]",
);
const currentOperationTextElement = document.querySelector(
  "[data-current-operation]",
);

const calculator = new Calculator(
  previousOperationTextElement,
  currentOperationTextElement,
);

numberButtons.forEach((button) => {
  button.addEventListener("click", () => {
    calculator.appendNumber(button.innerText);
    calculator.updateDisplay();
  });
});

operationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    calculator.chooseOperation(button.innerText);
    calculator.updateDisplay();
  });
});

equalsButton.addEventListener("click", (button) => {
  calculator.compute();
  calculator.updateDisplay();
});

allClearButton.addEventListener("click", (button) => {
  calculator.clear();
  calculator.updateDisplay();
});

deleteButton.addEventListener("click", (button) => {
  calculator.delete();
  calculator.updateDisplay();
});

//Adding keyboard based controls
document.addEventListener("keydown", (e) => {
  if ((e.key >= "0" && e.key <= "9") || e.key === ".") {
    calculator.appendNumber(e.key);
    calculator.updateDisplay();
  } else if (e.key === "+" || e.key === "-") {
    calculator.chooseOperation(e.key);
    calculator.updateDisplay();
  } else if (e.key === "*" || e.key.toLowerCase() === "x") {
    calculator.chooseOperation("×");
    calculator.updateDisplay();
  } else if (e.key === "/") {
    e.preventDefault();
    calculator.chooseOperation("÷");
    calculator.updateDisplay();
  } else if (e.key === "Enter") {
    e.preventDefault();
    calculator.compute();
    calculator.updateDisplay();
  } else if (e.key === "Backspace") {
    calculator.delete();
    calculator.updateDisplay();
  } else if (e.key === "Escape") {
    calculator.clear();
    calculator.updateDisplay();
  }
});
