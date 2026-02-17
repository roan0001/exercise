const list = document.querySelector("ul");

const li = document.createElement("li");
li.style.setProperty("--height", "30");
list.appendChild(li);

const columnArray = [];

setInterval(generateColumns, 1000);
//array for generator for tal / elementer med forskellige højter
function generateColumns() {
  columnArray.push(Math.round(Math.random() * 100) + 1);
  console.log("columnArray", columnArray);
  const li = document.createElement("li");
  //const li der tager fat i li
  if (columnArray.length > 20) {
    columnArray.shift();
  }
  li.style.setProperty("--height", columnArray[columnArray.length - 1]);
  list.appendChild(li);
  //her kommer der flere søjler til
}

//krav for opgave: Antallet af kunder skal være en værdi mellem 0 og 100
// Der skal vises 20 søjler og den yderst til højre skal være den nyeste.
// Det kan godt være at diagrammet først skal fyldes før du når op på 20 søjler,
// det kommer an på hvordan du laver det.
// En ny måling/søjle skal tilføjes hvert sekund.
