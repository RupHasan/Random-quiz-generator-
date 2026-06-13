let resultsToShow = [];
let checkArray = [];
let mainObject = {};
let num; let question;
let answer; let wrongAnswer;
let points = 0;
let numberOfQuiz = Number(prompt("How many quiz do you want to answer?"));
document.querySelector("#points").innerHTML = points

if (numberOfQuiz <= 0 || numberOfQuiz == NaN) {
  alert("You must enter a positive number!")
  location.reload(true);
} else {
  fetch(`https://opentdb.com/api.php?amount=${numberOfQuiz}&type=multiple`)
  .then((item)=> {
    return item.json()})
  .then((item)=> {
    mainObject = item;
    console.log(item)
    document.querySelector(".loader").classList.remove("loader")
    for (let i = 0; i < item.results.length; i++) {
      cardCreator(i);
    }
  })
}

function cardCreator(index) {
  question = mainObject.results[index].question
  answer = mainObject.results[index].correct_answer
  wrongAnswer = mainObject.results[index].incorrect_answers
  checkArray = [];
  resultsToShow = [];
  shuffleArray(index);
  resultsToShow = checkArray.map(n => n == 0?wrongAnswer[0]: n == 1?wrongAnswer[1]: n == 2?wrongAnswer[2]: answer);
  render(index);
}

function shuffleArray(index) {
  randomNum();
  function randomNum() {
    num = Math.floor(Math.random()*4)
    checkArray.length < 4 ? checkNum(): null;
  }
  function checkNum() {
    if (checkArray.includes(num)) {
      randomNum();
    } else {
      checkArray.push(num);
      randomNum();
    }
  }
}

function render(index) {
  document.querySelector(".cardContainer").innerHTML += `
  <div class="card">
  <p class = "question">${question}</p>
  <div class="ansContainer">

  </div>
  </div>
  `;
  renderAns()

  function renderAns() {
    console.log(checkArray)
    for (let i = 0; i < 4; i++) {
      document.querySelectorAll(".cardContainer .ansContainer")[index].innerHTML += `<button class="ansText" onclick="checkAns(${checkArray[i]}, this);">${resultsToShow[i]}</button>`;
    }
  }
  document.querySelector("#points").innerHTML = points;
}

function checkAns(info, btn) {
  if (info == 3) {
    points++;
    btn.classList.add("correctAnswer")
  } else {
    btn.classList.add("incorrectAnswers")
  }

  const parentContainer = btn.parentNode;
  parentContainer.innerHTML += `<div class="hider"></div>`;
  document.querySelector("#points").innerHTML = points;
}

function finishQuiz() {
  const hiderCount = document.getElementsByClassName("hider").length;
  if (hiderCount == numberOfQuiz) {
    document.querySelector("header").innerHTML = "";
    document.querySelector("main").innerHTML = `
    <div id="finish-quiz-container">
    <h1 id="finish-quiz-header">Quiz Finished</h1>
    <p id="finish-quiz-point-container">You got <span class="finish-user-points">${points}<span> out of <span class="finish-total-points">${numberOfQuiz}</span>
    <button id="finish-quiz" onclick="location.reload(true)">New Quiz</button>
    </div>
    `;
    document.querySelector("footer").innerHTML = ``;
  } else {
    alert("Finish answering all the questions first!")
  }
}