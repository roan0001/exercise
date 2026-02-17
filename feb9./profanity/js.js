"use strict";

let hasTheButtonBeenClickedFlag = false;
let theText = document.querySelector("p").textContent;

const curseWords = [
  { bad: "var", good: "const" },
  { bad: "float", good: "grid" },
  { bad: "marquee", good: "just dont" },
];

document.querySelector("button").addEventListener("click", klik);

function klik() {
  if (hasTheButtonBeenClickedFlag === true) {
    //(hasTheButtonBeenClickedFlag) det er også en måde at skrive true
    //(!hasTheButtonBeenClickedFlag) ved udråbstegn ville det betyde false i stedet for
    //(hasTheButtonBeenClickedFlag === false)
    console.log("knappen har været trykket");
  } else {
    console.log("Knappen har IKKE være trykket");
    sfw();
  }
  hasTheButtonBeenClickedFlag = true;
}

function sfw() {
  console.log("theText", theText);
  //tekst fra html vises i consol via den har fpet en let med .textContent
  curseWords.forEach((word) => {
    console.log("bad word:", word.bad);
    console.log("good word:", word.good);
    console.log("**********");
  });
}
