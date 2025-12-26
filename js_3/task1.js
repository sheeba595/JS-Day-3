// Stored credentials
let storedUsername = "admin";
let storedPassword = "12345";

// User input
let username = prompt("Enter your username:");
let password = prompt("Enter your password:");

// Check login credentials
if (username === storedUsername && password === storedPassword) {
  console.log("Login successful");
} else {
  console.log("Invalid credentials!");
}
