// Get age from user
let age = Number(prompt("Enter your age:"));

// Check eligibility
if (age < 18) {
  console.log("You are not eligible for these activities.");
} else {
  if (age >= 18) {
    console.log("Eligible to vote.");
  }
  if (age >= 21) {
    console.log("Can drink alcohol.");
  }
  if (age >= 25) {
    console.log("Can rent a car.");
  }
}
