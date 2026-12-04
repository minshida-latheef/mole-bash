const holes = document.querySelectorAll(".hole");
const scoreEl = document.getElementById("score");
const timeLeftEl = document.getElementById("time-left");
const startBtn = document.getElementById("start-btn");

let score = 0;
let timeLeft = 30;
let activeHole = null;
let moleTimer = null;
let countdownTimer = null;
let isPlaying = false;

function randomHole() {
  holes.forEach((hole) => {
    hole.classList.remove("mole");
    hole.textContent = "";
  });

  const randomIndex = Math.floor(Math.random() * holes.length);
  const selected = holes[randomIndex];
  selected.classList.add("mole");
  selected.textContent = "🐹";
  activeHole = selected.dataset.index;
}

function startGame() {
  if (isPlaying) return;

  isPlaying = true;
  score = 0;
  timeLeft = 30;
  scoreEl.textContent = score;
  timeLeftEl.textContent = timeLeft;
  startBtn.disabled = true;
  startBtn.textContent = "Playing...";

  randomHole();
  moleTimer = setInterval(randomHole, 700);

  countdownTimer = setInterval(() => {
    timeLeft--;
    timeLeftEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(moleTimer);
  clearInterval(countdownTimer);
  isPlaying = false;
  activeHole = null;

  holes.forEach((hole) => {
    hole.classList.remove("mole");
    hole.textContent = "";
  });

  startBtn.disabled = false;
  startBtn.textContent = "Play Again";
  alert(`Time's up! Final Score: ${score}`);
}

holes.forEach((hole) => {
  hole.addEventListener("mousedown", () => {
    if (!isPlaying) return;

    if (hole.dataset.index === activeHole) {
      score++;
      scoreEl.textContent = score;
      activeHole = null;
      hole.classList.remove("mole");
      hole.textContent = "💥";
    }
  });
});

startBtn.addEventListener("click", startGame);
