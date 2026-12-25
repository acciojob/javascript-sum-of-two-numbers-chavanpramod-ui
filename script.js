let input1 = prompt("Enter the first number:");
let input2 = prompt("Enter the second number:");

const errorMessage = "Invalid input. Please enter a valid number.";

if (
  input1 === null ||
  input2 === null ||
  input1.trim() === "" ||
  input2.trim() === ""
) {
  alert(errorMessage);
} else {
  const num1 = Number(input1.trim());
  const num2 = Number(input2.trim());

  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    alert(errorMessage);
  } else {
    alert(`The sum of ${num1} and ${num2} is ${num1 + num2}.`);
  }
}