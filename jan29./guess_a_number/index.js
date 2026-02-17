"use script";

const tooLowbtn = document.querySelector("#tooLow");
const tooHighbtn = document.querySelector("#tooHigh");
const rightbtn = document.querySelector("#right");
const startbtn = document.querySelector(".startGame");
let min = 0;
let max = 100;
let number;

console.log("gæt guess number");

//start game
startbtn.addEventListener("click", function () {
  console.log("startSpil");
  number = Math.floor((min + max) / 2);
  console.log("number guessed", number);

  //too high
  tooHighbtn.addEventListener("click", (e) => {
    console.log("tooHigh");
    max = number;
    number = Math.floor((min + max) / 2);
    console.log("number guessed", number);
    e.preventDefault();
  });
  //too low
  tooLowbtn.addEventListener("click", function () {
    console.log("tooLow");
    min = number;
    number = Math.floor((min + max) / 2);
    console.log("number guessed", number);
    e.preventDefault();
  });
}); //you got it right
rightbtn.addEventListener("click", function () {
  console.log("right");
  //   min = number;
  //   number = Math.floor((min + max) / 2);
  //   console.log("number guessed", number);
  e.preventDefault();
});
