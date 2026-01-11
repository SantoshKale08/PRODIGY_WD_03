const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset");
const pvpBtn = document.getElementById("pvp");
const aiBtn = document.getElementById("ai");

let currentPlayer = "X";
let board = Array(9).fill("");
let gameActive = true;
let vsAI = false;

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function checkWinner() {
  for (let pattern of winPatterns) {
    const [a,b,c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      pattern.forEach(i => cells[i].classList.add("win"));
      statusText.textContent = `Player ${board[a]} Wins!`;
      gameActive = false;
      return;
    }
  }

  if (!board.includes("")) {
    statusText.textContent = "It's a Draw!";
    gameActive = false;
  }
}

function handleClick(e) {
  const index = [...cells].indexOf(e.target);
  if (board[index] || !gameActive) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  checkWinner();

  if (gameActive) {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;

    if (vsAI && currentPlayer === "O") {
      setTimeout(aiMove, 500);
    }
  }
}

function aiMove() {
  const emptyIndexes = board
    .map((v,i) => v === "" ? i : null)
    .filter(v => v !== null);

  const randomIndex = emptyIndexes[Math.floor(Math.random() * emptyIndexes.length)];
  board[randomIndex] = "O";
  cells[randomIndex].textContent = "O";
  checkWinner();

  if (gameActive) {
    currentPlayer = "X";
    statusText.textContent = "Player X's Turn";
  }
}

cells.forEach(cell => cell.addEventListener("click", handleClick));

resetBtn.addEventListener("click", () => {
  board.fill("");
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("win");
  });
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's Turn";
});

pvpBtn.addEventListener("click", () => {
  vsAI = false;
  pvpBtn.classList.add("active");
  aiBtn.classList.remove("active");
  resetBtn.click();
});

aiBtn.addEventListener("click", () => {
  vsAI = true;
  aiBtn.classList.add("active");
  pvpBtn.classList.remove("active");
  resetBtn.click();
});
