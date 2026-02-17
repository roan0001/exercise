console.log("getRandomNumber", getRandomNumber(3));

function getRandomNumber(max) {
  return Math.floor(Math.random() * max);
}
//han sagde vi bare skulle glemme denne øvelse igen?


//------------------------------------------------//

function $(elName) {
  return document.querySelector(elName);
}

// document.querySelector(".mitPTag").innerHTML = Modulies;
//den kan dnu skrives i stedet som den under
$(".mitPTag").innerHTML = Modulies;
$$(".myListElement").forEach((elm, 1) => {
  elm.innerHTML = "hej" + i;
});