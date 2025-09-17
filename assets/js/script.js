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

let number1, number2, operator;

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
    default:
      throw new Error("Invalid operator " + operator);
      break;
  }
};
