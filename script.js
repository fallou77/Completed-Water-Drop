let gameRunning = false;
let dropMaker;
let timer;
let score = 0;
let timeLeft = 30;

const difficultySelect = document.getElementById("difficulty");

let winningScore = 20;
let dropSpeed = 4000;
let dropFrequency = 700;

const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const gameContainer = document.getElementById("game-container");
const milestoneDisplay = document.getElementById("milestone-message");

const milestoneMessages = [
  { score: 5, message: "Great start!" },
  { score: 10, message: "Halfway there!" },
  { score: 15, message: "You're almost there!" },
  { score: 20, message: "Amazing! Keep it up!" }
];

let reachedMilestones = [];

const winningMessages = [
  "You did it! You collected enough clean water drops!",
  "Amazing work! You helped bring clean water closer!",
  "Great job! Your water mission was successful!"
];

const losingMessages = [
  "Almost there! Try again and collect more drops.",
  "Keep going! Every drop counts.",
  "Nice try! Play again and reach the goal."
];

startBtn.addEventListener("click", startGame);
resetBtn.addEventListener("click", resetGame);

function setDifficulty() {
  const selectedDifficulty = difficultySelect.value;

  if (selectedDifficulty === "easy") {
    timeLeft = 40;
    winningScore = 15;
    dropSpeed = 5000;
    dropFrequency = 900;
  } else if (selectedDifficulty === "normal") {
    timeLeft = 30;
    winningScore = 20;
    dropSpeed = 4000;
    dropFrequency = 700;
  } else if (selectedDifficulty === "hard") {
    timeLeft = 20;
    winningScore = 25;
    dropSpeed = 2500;
    dropFrequency = 450;
  }
}

function startGame() {
  if (gameRunning) return;

  gameRunning = true;
  score = 0;
  reachedMilestones = [];

  setDifficulty();

  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  startBtn.textContent = "Game Running...";
  difficultySelect.disabled = true;
  milestoneDisplay.textContent = "";
  gameContainer.innerHTML = "";

  dropMaker = setInterval(createDrop, dropFrequency);

  timer = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function createDrop() {
  const drop = document.createElement("div");

  const isBadDrop = Math.random() < 0.3;
  drop.className = isBadDrop ? "water-drop bad-drop" : "water-drop";

  const size = Math.random() * 30 + 40;
  drop.style.width = `${size}px`;
  drop.style.height = `${size}px`;

  const gameWidth = gameContainer.offsetWidth;
  const xPosition = Math.random() * (gameWidth - size);
  drop.style.left = `${xPosition}px`;

  drop.style.animationDuration = `${dropSpeed}ms`;

  drop.addEventListener("click", () => {
    if (!gameRunning) return;

    if (isBadDrop) {
      score = Math.max(0, score - 2);
    } else {
      score++;
      scoreDisplay.textContent = score;
      checkMilestone();
    }

    if (isBadDrop) {
      scoreDisplay.textContent = score;
    }

    drop.remove();
  });

  gameContainer.appendChild(drop);

  drop.addEventListener("animationend", () => {
    drop.remove();
  });
}

function checkMilestone() {
  for (let i = 0; i < milestoneMessages.length; i++) {
    if (
      score >= milestoneMessages[i].score &&
      !reachedMilestones.includes(milestoneMessages[i].score)
    ) {
      milestoneDisplay.textContent = milestoneMessages[i].message;
      reachedMilestones.push(milestoneMessages[i].score);

      setTimeout(() => {
        milestoneDisplay.textContent = "";
      }, 2000);

      break;
    }
  }
}

function endGame() {
  gameRunning = false;

  clearInterval(dropMaker);
  clearInterval(timer);

  gameContainer.innerHTML = "";

  const message = document.createElement("div");
  message.className = "game-message";

  if (score >= winningScore) {
    const randomMessage = winningMessages[Math.floor(Math.random() * winningMessages.length)];
    message.textContent = `${randomMessage} You scored ${score} points!`;
    createConfetti();
  } else {
    const randomMessage = losingMessages[Math.floor(Math.random() * losingMessages.length)];
    message.textContent = `${randomMessage} You scored ${score}. The goal was ${winningScore}.`;
  }

  gameContainer.appendChild(message);

  startBtn.textContent = "Play Again";
  difficultySelect.disabled = false;
}

function resetGame() {
  gameRunning = false;

  clearInterval(dropMaker);
  clearInterval(timer);

  score = 0;
  timeLeft = 30;
  reachedMilestones = [];

  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  startBtn.textContent = "Start Game";
  difficultySelect.disabled = false;
  milestoneDisplay.textContent = "";
  gameContainer.innerHTML = "";
}

function createConfetti() {
  for (let i = 0; i < 40; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";

    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.animationDelay = Math.random() * 1.5 + "s";

    gameContainer.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 3000);
  }
}
