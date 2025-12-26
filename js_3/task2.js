// Get traffic light color from user
let color = prompt("Enter traffic light color (red, yellow, green):");

// Convert input to lowercase for safe comparison
color = color.toLowerCase();

// Check traffic rules
if (color === "red") {
  console.log("Stop!");
} else if (color === "yellow") {
  console.log("Slow down!");
} else if (color === "green") {
  console.log("Go!");
} else {
  console.log("Invalid color!");
}
