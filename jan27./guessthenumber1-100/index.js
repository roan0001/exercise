/*console.log("Random", Math.floor(Math.random() * 10));*/

console.log("gæt et tal");

let hemmeligTal = Math.floor(Math.random() * 100);
console.log("Det Hemmelige Tal Er: " + hemmeligTal);

document.querySelector("#checkTap").addEventListener("click", checkGuess);

function checkGuess() {
  const input = Number(document.querySelector("#guess").value);
  if (input === hemmeligTal) {
    konfetti();
  } else {
    gameOver();
  }
}

function konfetti() {
  document.querySelector("#result").textContent = "Tillykke!";
  setTimeout(resetGame, 1500);
}

function gameOver() {
  document.querySelector("#result").textContent = "Øv, det en ommer.";
  document.querySelector("#guess").value = "";
}

function resetGame() {
  hemmeligTal = Math.floor(Math.random() * 100);
  console.log("Det Udvalgte tal er: " + hemmeligTal);
  document.querySelector("#guess").value = "";
  document.querySelector("#result").textContent = "";
}
