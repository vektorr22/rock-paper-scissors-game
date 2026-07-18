//Getting all elements and assigning a variable to them

const gameResult = document.getElementById("display-result");
const playRock = document.getElementById("play-rock");
const playPaper = document.getElementById("play-paper");
const playScissors = document.getElementById("play-scissors");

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

//Displaying game results
function showResult(message) {
  gameResult.innerHTML = message;
  gameResult.style.fontSize = "20px";
  gameResult.style.display = "block";
  gameResult.style.textAlign = "center";
  gameResult.style.fontWeight = "bold";
}

//Actual gameplay
function gamePlay(playerChoice) {
  const computerChoice = getComputerPlayer();
  if (playerChoice === computerChoice) {
    alert(`computer chose: ${computerChoice}`);
    showResult("THIS IS A TIE");
  } else if (
    (playerChoice === "rock" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "rock")
  ) {
    alert(`computer chose: ${computerChoice}`);
    showResult("YOU LOSE");
  } else {
    alert(`computer chose: ${computerChoice}`);
    showResult("YOU WIN");
  }
}
