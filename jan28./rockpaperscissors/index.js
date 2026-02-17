"use strict";

const rockBtn = document.querySelector(".rock");
const paperBtn = document.querySelector(".paper");
const scissorsBtn = document.querySelector(".scissors");
const player1 = document.querySelector("#player1");
const player2 = document.querySelector("#player2");
let userChoice;
let computerChoice;

console.log("Hello");

document.addEventListener("DOMContentLoaded", init);
function init() {
  rockBtn.addEventListener("click", rockClick);
  paperBtn.addEventListener("click", paperClick);
  scissorsBtn.addEventListener("click", scissorsClick);
  console.log("test");
}

function rockClick() {
  console.log("ROCK!");
  userChoice = "rock";
  computerChooses();
}

function paperClick() {
  console.log("PAPER!");
  userChoice = "paper";
  computerChooses();
}

function scissorsClick() {
  console.log("SCISSORS!");
  userChoice = "scissors";
  computerChooses();
}

//computer choice

function computerChooses() {
  const randomNumber = Math.floor(Math.random() * 3);

  if (randomNumber === 0) {
    computerChoice = "rock";
  } else if (randomNumber === 1) {
    computerChoice = "paper";
  } else {
    computerChoice = "scissors";
  }
  console.log("Computer Chooses", computerChoice);
  handShakeStart();
}

function handShakeStart() {
  player1.classList.add("shake");
  player2.classList.add("shake");

  setTimeout(() => {
    player1.classList.remove("shake");
    player2.classList.remove("shake");
  }, 1500);
}

function showChoices() {
  // vis spillerens valg
  player1.classList.add(userChoice);

  // vis computerens valg
  player2.classList.add(computerChoice);
}

function resetGame() {}

//vis valg

//vis resultat

//Reset site
