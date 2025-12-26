// Get marks from user
let marks = Number(prompt("Enter your marks (0-100):"));

// Initialize grade and remark
let grade = "";
let remark = "";

// Determine grade and remark
if (marks >= 90 && marks <= 100) {
  grade = "A+";
  remark = "Excellent";
} else if (marks >= 80 && marks <= 89) {
  grade = "A";
  remark = "Good";
} else if (marks >= 70 && marks <= 79) {
  grade = "B";
  remark = "Average";
} else if (marks >= 60 && marks <= 69) {
  grade = "C";
  remark = "Poor";
} else if (marks < 60 && marks >= 0) {
  grade = "F";
  remark = "Fail";
} else {
  console.log("Invalid marks entered!");
}

// Display result
if (grade !== "") {
  console.log("Marks:", marks);
  console.log("Grade:", grade);
  console.log("Remark:", remark);
}
