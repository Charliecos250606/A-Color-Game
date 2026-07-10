const redBtn = document.querySelector(".red");
const blueBtn = document.querySelector(".blue");
const yellowBtn = document.querySelector(".yellow");
const greenBtn = document.querySelector(".green");
const box = document.querySelectorAll(".box");
const choosenColor = document.querySelector(".color-value");
const outcome = document.querySelector(".outcome-value");
const predictBtn = document.getElementById("predict-btn");
const gameParagraph = document.querySelector(".game-para");
const totalGames = document.querySelector(".total-games");
const accuracyValue = document.querySelector(".accuracy");

redBtn.addEventListener("click", selectColor);
blueBtn.addEventListener("click", selectColor);
yellowBtn.addEventListener("click", selectColor);
greenBtn.addEventListener("click", selectColor);

function selectColor(e) {
  console.log(`${e.target.value} Button clicked`);
  choosenColor.textContent = e.target.value;
  outcome.textContent = "";
}

predictBtn.addEventListener("click", getOutcome);

const colors = {
  1: "red",
  2: "green",
  3: "blue",
  4: "yellow",
};
const scoreValue = document.querySelector(".score-value");
let score = 0;
let total = 0;

function getOutcome() {
  let randNum = Math.floor(Math.random() * 4) + 1;
  //   console.log(randNum);
  outcome.textContent = colors[randNum];
  if (choosenColor.textContent == "") {
    gameParagraph.textContent = "Please choose a color to predict";
    gameParagraph.style.color = "yellow";
  } else if (colors[randNum] == choosenColor.textContent) {
    console.log("You Won!");
    gameParagraph.textContent = "Congratulations, your prediction was correct.";
    gameParagraph.style.color = "rgb(19, 200, 19)";
    score++;
    total++;
  } else {
    console.log("Sorry, Try another time");
    gameParagraph.textContent = "Sorry, Try another time";
    gameParagraph.style.color = "red";
    total++;
  }
  scoreValue.textContent = score;
  totalGames.textContent = total;
  choosenColor.textContent = "";
  let accuracy = (score / total) * 100;
  accuracyValue.textContent = `${accuracy} %`;
}
