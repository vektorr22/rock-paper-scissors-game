/*
JAVASCRIPT SKILLS IMPLEMENTED IN THIS PROJECT
--VARIABLES ( state variables, let , const)
--DATA TYPES (
PRIMTIVE--STRINGS, BOOLEANS
REFERENCE--OBJECT,FUNCTIONS)
--CONDITIONALS (multi i.e if--else-if--else)
--DOM (MANIPULATION,UPDATING THE UI DYNAMICALLY )
--DEBUGGING
--RANDOM NUMBERS
--EVENT LISTENERS
--OPERATORS ( ASSIGNMENT,LOGICAL,COMPARISON,ARITHMETIC,)\
--CHANGE BACKGROUND THEME
--setInterval()
--clearInterval()

*/

//Getting all elements and assigning a variable to them
const playRock = document.querySelector(".play-rock");
const playPaper = document.querySelector(".play-paper");
const playScissors = document.querySelector(".play-scissors");
const gameResult = document.getElementById("display-result");
const displayMove = document.getElementById("display-move");
const displayScore = document.querySelector("#display-score");
const autoPlay = document.getElementById("auto-play");
const resetScore = document.getElementById("reset-score");
const bodyTheme = document.getElementById("body-theme");
const buttons = document.querySelectorAll(".play-button");
let intervalId;
const score = {
  wins: 0,
  losses: 0,
  ties: 0,
};
//state variables
let isAutoPlay = false;
let islightMode = false;

//Getting computer input
function getComputerPlayer() {
  const playComputer = Math.random();
  if (playComputer <= 1 / 3) {
    return "rock";
  } else if (playComputer > 1 / 3 && playComputer <= 2 / 3) {
    return "paper";
  } else {
    return "scissors";
  }
}

//Getting player input
playRock.addEventListener("click", function () {
  gamePlay("rock");
});
playPaper.addEventListener("click", function () {
  gamePlay("paper");
});
playScissors.addEventListener("click", function () {
  gamePlay("scissors");
});

//Autoplay game
autoPlay.addEventListener("click", function () {
  if (!isAutoPlay) {
    intervalId = setInterval(function () {
      const playerChoice = getComputerPlayer();
      gamePlay(playerChoice);
    }, 1000);
    isAutoPlay = true;
    autoPlay.innerHTML = "Stop Autoplay";
  } else {
    autoPlay.innerHTML = "Autoplay";
    isAutoPlay = false;
    clearInterval(intervalId);
  }
});

//Displaying game results
function showResult(message) {
  gameResult.innerHTML = message;
  gameResult.style.fontSize = "20px";
  gameResult.style.fontWeight = "bold";
}
//DISPLAYING PLAYERS MOVE
function showMove(playerChoice, computerChoice) {
  displayMove.innerHTML = `
  YOU
  <img src="${playerChoice}.svg" alt="${playerChoice}" class="move-icon">
  <img src="${computerChoice}.svg" alt="${computerChoice}" class="move-icon">
  COMPUTER
  `;
}
//DISPLAY GAME SCORE
function getScore() {
  displayScore.innerHTML = `wins: ${score.wins} |losses:${score.losses}| Ties:${score.ties}`;
}
//RESET SCORE
resetScore.addEventListener("click", function () {
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;
  getScore();
});
//BODY THEME
bodyTheme.addEventListener("click", function () {
  if (!islightMode) {
    document.body.style.background = "white";
    document.body.style.color = "black";
    buttons.forEach((button) => {
      button.style.background = "black";
    });

    islightMode = true;
  } else {
    document.body.style.background = "black";
    document.body.style.color = "white";
    buttons.forEach((button) => {
      button.style.background = "transparent";
    });
    islightMode = false;
  }
});
//Actual gameplay
function gamePlay(playerChoice) {
  const computerChoice = getComputerPlayer();
  getScore();
  showMove(playerChoice, computerChoice);
  if (playerChoice === computerChoice) {
    score.ties++;
    showResult("THIS IS A TIE");
  } else if (
    (playerChoice === "rock" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "rock")
  ) {
    score.losses++;
    showResult("YOU LOSE");
  } else {
    score.wins++;
    showResult("YOU WIN");
  }
}
getScore();
