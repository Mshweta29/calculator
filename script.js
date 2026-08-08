let currentValue = "0";
let previousValue = "";
let operator = "";
let shouldResetDisplay = false;

const currentDisplay = document.querySelector(".current");
const previousDisplay = document.querySelector(".previous");

function updateDisplay() {
  currentDisplay.textContent = currentValue;
  previousDisplay.textContent = previousValue + " " + operator;
}

function addNumber(num) {
  if (shouldResetDisplay) {
    currentValue = num;
    shouldResetDisplay = false;
  } else {
    if (currentValue === "0" && num !== "00") {
      currentValue = num;
    } else {
      if (currentValue.length < 12) {
        currentValue += num;
      }
    }
  }
  updateDisplay();
}

function addDecimal() {
  if (shouldResetDisplay) {
    currentValue = "0.";
    shouldResetDisplay = false;
  } else if (!currentValue.includes(".")) {
    currentValue += ".";
  }
  updateDisplay();
}

function addOperator(op) {
  previousValue = currentValue;
  operator = op;
  shouldResetDisplay = true;
  updateDisplay();
}

function calculate() {
  if (!operator || !previousValue) return;

  let prev = parseFloat(previousValue);
  let current = parseFloat(currentValue);
  let result;

  switch (operator) {
    case "+":
      result = prev + current;
      break;
    case "-":
      result = prev - current;
      break;
    case "*":
      result = prev * current;
      break;
    case "/":
      if (current === 0) {
        currentValue = "Error";
        updateDisplay();
        return;
      }
      result = prev / current;
      break;
    case "%":
      result = prev % current;
      break;
  }

  previousDisplay.textContent =
    previousValue + " " + operator + " " + currentValue + " =";
  currentValue = parseFloat(result.toFixed(10)).toString();
  operator = "";
  previousValue = "";
  shouldResetDisplay = true;
  updateDisplay();
}

function clearAll() {
  currentValue = "0";
  previousValue = "";
  operator = "";
  shouldResetDisplay = false;
  updateDisplay();
}

function deleteLast() {
  if (shouldResetDisplay) return;
  if (currentValue.length === 1) {
    currentValue = "0";
  } else {
    currentValue = currentValue.slice(0, -1);
  }
  updateDisplay();
}
