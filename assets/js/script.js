const numberBtn = document.querySelectorAll(".btn--number");
const signBtn = document.querySelectorAll(".btn--sign");
const display = document.getElementById("display");
const acBtn = document.getElementById("ac-btn");
const equalsBtn = document.getElementById("equals-btn");
const decimalBtn = document.getElementById("decimal-btn");
const backBtn = document.getElementById("back-btn");
let number1, number2, sign, result;

//Basic functions

const add = (a, b) => {
  return a + b;
};

const subtract = (a, b) => {
  return a - b;
};

const multiply = (a, b) => {
  return a * b;
};

const divide = (a, b) => {
  if (b === 0) {
    return;
  }
  return a / b;
};

const operate = (number1, number2, sign) => {
  switch (sign) {
    case "+":
      return add(number1, number2);
      break;
    case "-":
      return subtract(number1, number2);
      break;
    case "x":
      return multiply(number1, number2);
    case "/":
      return divide(number1, number2);
  }
};

//Populate display

let temp = ""; // Temporary var which stores input

const populateDisplay = (btn) => {
  display.innerText += btn.innerText;
  temp += btn.innerText;
};

numberBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (result || result === 0) {
      clearDisplay();
    }
    populateDisplay(btn);
  });
});

//Clear display

const clearDisplay = () => {
  display.innerText = "";
  number1 = null;
  number2 = null;
  sign = null;
  result = null;
  temp = "";
};

acBtn.addEventListener("click", clearDisplay);

//Handle sign

signBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    const signInput = btn.innerText;
    if (number1 && sign) {
      let tempResult = calculateResult();
      if (!tempResult) return;
      display.innerText = tempResult;
      sign = signInput;
    }
    if (!number1) {
      number1 = parseFloat(temp);
      temp = "";
    }
    if (!sign) {
      display.innerText += signInput;
      sign = btn.innerText;
    }
    if (result) {
      number1 = result;
      display.innerText += signInput;
      sign = signInput;
      temp = "";
      result = null;
    }
  });
});

// Operation

const calculateResult = () => {
  if (!temp || !number1) return;
  number2 = parseFloat(temp);
  result = operate(number1, number2, sign);
  return result;
};

equalsBtn.addEventListener("click", () => {
  let tempResult = calculateResult();
  if ((!number1 && number1 !== 0) || (!number2 && number2 !== 0) || !sign)
    return;
  if (number2 === 0 && sign === "/") {
    display.innerText = "Nuh uh";
    return;
  }
  display.innerText = parseFloat(tempResult.toFixed(5));
});

// Handle decimal

decimalBtn.addEventListener("click", () => {
  if (!temp.includes(".")) {
    display.innerText += ".";
    temp += ".";
  }
});

//Handle backspace
backBtn.addEventListener("click", () => {
  if (!display.innerText) {
    return;
  }
  display.innerText = display.innerText.slice(0, display.innerText.length - 1);
  temp = temp.slice(0, temp.length - 1);

  if (!display.innerText.includes(sign)) {
    sign = null;
    temp = display.innerText;
    number1 = null;
  }

  if (!temp && !sign) {
    number1 = null;
  }
  if (result) {
    clearDisplay();
  }
});
