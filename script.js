const WIN_SCORE = 5;

const icons = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️"
};

const options = ["rock", "paper", "scissors"];

let playerScore = 0;
let computerScore = 0;
let gameOver = false;

const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const playerHandEl = document.getElementById("player-hand");
const computerHandEl = document.getElementById("computer-hand");
const resultEl = document.getElementById("result");
const choiceButtons = document.querySelectorAll(".choice");
const resetBtn = document.getElementById("reset");

function getComputerChoice() {
  const index = Math.floor(Math.random() * options.length);
  return options[index];
}

function getWinner(player, computer) {
  if (player === computer) return "draw";

  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "player";
  }
  return "computer";
}

function setResult(text, type) {
  resultEl.textContent = text;
  resultEl.className = "result " + type;
}

function setButtonsDisabled(state) {
  choiceButtons.forEach(function (btn) {
    btn.disabled = state;
  });
}

function playRound(playerChoice) {
  if (gameOver) return;

  const computerChoice = getComputerChoice();
  const winner = getWinner(playerChoice, computerChoice);

  // Hands ko shake animation ke saath dikhao
  playerHandEl.textContent = "✊";
  computerHandEl.textContent = "✊";
  playerHandEl.classList.add("shake");
  computerHandEl.classList.add("shake");
  setButtonsDisabled(true);

  setTimeout(function () {
    playerHandEl.classList.remove("shake");
    computerHandEl.classList.remove("shake");

    playerHandEl.textContent = icons[playerChoice];
    computerHandEl.textContent = icons[computerChoice];

    if (winner === "player") {
      playerScore++;
      setResult("Tum jeet gaye! 🎉", "win");
    } else if (winner === "computer") {
      computerScore++;
      setResult("Computer jeet gaya 😅", "lose");
    } else {
      setResult("Draw! Dobara try karo", "draw");
    }

    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;

    checkGameOver();
  }, 500);
}

function checkGameOver() {
  if (playerScore === WIN_SCORE) {
    gameOver = true;
    setResult("🏆 Congratulations! Tum game jeet gaye!", "win");
  } else if (computerScore === WIN_SCORE) {
    gameOver = true;
    setResult("💻 Computer ne game jeet liya. Better luck next time!", "lose");
  } else {
    setButtonsDisabled(false);
  }
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  gameOver = false;

  playerScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;
  playerHandEl.textContent = "❔";
  computerHandEl.textContent = "❔";
  setResult("Apna choice select karo 👇", "");
  setButtonsDisabled(false);
}

choiceButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    playRound(btn.dataset.choice);
  });
});

resetBtn.addEventListener("click", resetGame);