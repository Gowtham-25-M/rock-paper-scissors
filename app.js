const choices = ["rock", "paper", "scissors"];
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay  = document.getElementById("resultDisplay");
const PlayerScoreDisplay = document.getElementById("PlayerScoreDisplay");
const ComputerScoreDisplay = document.getElementById("ComputerScoreDisplay");

let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice) {
  // normalize any incoming value like "Scissors" or extra spaces
  const player = String(playerChoice).trim().toLowerCase();
  const computer = choices[Math.floor(Math.random() * choices.length)];
  let result = "";

  if (player === computer) {
    result = "It's a Tie!";
  } else {
    switch (player) {
      case "rock":
        result = (computer === "scissors") ? "You Win!" : "You Lose!";
        break;
      case "paper":
        result = (computer === "rock") ? "You Win!" : "You Lose!";
        break;
      case "scissors":
        result = (computer === "paper") ? "You Win!" : "You Lose!";
        break;
      default:
        result = "Invalid choice!";
    }
  }

  playerDisplay.textContent = `PLAYER: ${player}`;
  computerDisplay.textContent = `COMPUTER: ${computer}`;
  resultDisplay.textContent = result;

  // reset and then colorize
  resultDisplay.classList.remove("greenText", "redText");

  if (result === "You Win!") {
    resultDisplay.classList.add("greenText");
    playerScore++;
    PlayerScoreDisplay.textContent = playerScore;
  } else if (result === "You Lose!") {
    resultDisplay.classList.add("redText");
    computerScore++;
    ComputerScoreDisplay.textContent = computerScore;
  }
}
