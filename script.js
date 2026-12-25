let input1 = prompt("Enter the first number:");
let input2 = prompt("Enter the second number:");

const errorMessage = "Invalid input. Please enter a valid number.";

const hasFirst = typeof input1 === "string" && input1.trim() !== "";
const hasSecond = typeof input2 === "string" && input2.trim() !== "";

if (!hasFirst || !hasSecond) {
  alert(errorMessage);
} else {
  const num1 = Number(input1.trim());
  const num2 = Number(input2.trim());

  if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
    alert(errorMessage);
  } else {
    alert(`The sum of ${num1} and ${num2} is ${num1 + num2}.`);
  }
}