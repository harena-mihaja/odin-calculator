const numberBtn = document.querySelectorAll(".btn--number");
const signBtn = document.querySelectorAll(".btn--sign");
const display = document.getElementById("display");
const acBtn = document.getElementById("ac-btn");
const equalsBtn = document.getElementById("equals-btn");

let number1, number2, operator;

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
  return a / b;
};

const operate = (number1, number2, operator) => {
  switch (operator) {
    case "+":
      return add(number1, number2);
      break;
    case "-":
      return subtract(number1, number2);
      break;
    case "*":
      return multiply(number1, number2);
    case "/":
      return divide(number1, number2);
  }
};

//Populate display

let temp; // Temporary var which stores input

const populateDisplay = (btn) => {
  display.innerText += btn.innerText;
  temp += btn.innerText;
};

numberBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    populateDisplay(btn);
  });
});

//Clear display

const clearDisplay = () => {
  display.innerText = "";
};

acBtn.addEventListener("click", clearDisplay);
