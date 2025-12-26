// Get player choice
let playerChoice = prompt("Choose rock, paper, or scissors:").toLowerCase();

// Generate computer choice randomly
let options = ["rock", "paper", "scissors"];
let computerChoice = options[Math.floor(Math.random() * 3)];

console.log("Player chose:", playerChoice);
console.log("Computer chose:", computerChoice);

// Determine winner
if (playerChoice === computerChoice) {
  console.log("It's a tie!");
} else if (
  (playerChoice === "rock" && computerChoice === "scissors") ||
  (playerChoice === "paper" && computerChoice === "rock") ||
  (playerChoice === "scissors" && computerChoice === "paper")
) {
  console.log("You win! 🎉");
} else if (
  (playerChoice === "rock" || playerChoice === "paper" || playerChoice === "scissors")
) {
  console.log("Computer wins! 💻");
} else {
  console.log("Invalid choice! Please choose rock, paper, or scissors.");
}
