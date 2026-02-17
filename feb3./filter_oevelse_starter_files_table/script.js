document.querySelectorAll("button").forEach((btn, i, arr) => {
  console.log("btn", btn);
  btn.addEventListener("click", klik);
  // console.log("i", i);
  // console.log("arr", arr);
  // console.log("erdetetparameter", erdetetparameter);
});

//der mangler en del i det her js men jeg har skrevet så meget jeg kunne få ned

function klik(evt) {
  evt.target;
  console.log("klik", evt.target.dataset.filter);
  showTheseVehicles(evt.target.dataset.filter);
}
//det er noget med at vi laver en function der kan overtage for de variabler længere ned epå siden

const vehicles = [
  { type: "Bus", fuel: "Diesel", passengers: 45, stops: ["Nørrebrogade", "Elmegade"] },
  { type: "Bil", fuel: "Benzin", passengers: 4, ownedBy: "Klaus" },
  { type: "Cykel", fuel: "Rugbrød", passengers: 0, ownedBy: "Jonas", isElectric: true },
  { type: "Bil", passengers: 5, ownedBy: "Elon", isElectric: true },
  { type: "MC", fuel: "Benzin", passengers: 2, ownedBy: "Fonda" },
  { type: "Cykel", fuel: "Rugbrød", passengers: 2, ownedBy: "Vingegård", isTandem: true },
  { type: "MC", fuel: "Benzin", passengers: 2, ownedBy: "Yolanda" },
  { type: "Knallert", fuel: "Benzin", passengers: 1, ownedBy: "Børge" },
  { type: "Knallert", fuel: "Benzin", passengers: 1, ownedBy: "Jonas" },
  { type: "Løbehjul", passengers: 1, isElectric: true },
];
const tbodyPointer = document.querySelector("tbody");

const electricVeh = vehicles.filter((veh) => veh.isElectric);
console.log("electricVeh", electricVeh);
const moreThanTwoSeats = vehicles.filter((veh) => veh.passengers > 2);
console.log("moreThanTwoSeats", moreThanTwoSeats);
const electricOwnedByJonas = vehicles.filter((veh) => veh.isElectric && veh.ownedBy === "Jonas");
console.log("electricOwnedByJonas", electricOwnedByJonas);
// const ryeBreadMoreThanOnePass = vehicles.filter((veh) => veh.passengers > 1 & & veh.

showTheseVehicles(vehicles);

function showTheseVehicles(arr) {
  tbodyPointer.innerHTML = "";
  arr.forEach((each) => {
    // console.log("each.stops", each.stops);
    // let stopsText;
    // if (each.stops === undefined) {
    //   console.log("Den er undifined");
    //   stopsText = "-";
    // } else {
    //   stopsText = each.stops;
    // }
    //Det var reaction i forhold til hvad der var undefined og ellers gjorde den blot det den skulle
    tbodyPointer.innerHTML += `<tr>
  <td>${each.type}</td>
  <td>${each.fuel}</td>
  <td>${each.passengers}</td> 
  <td>${stopsText ? each.stops : "-"}</td>
  <td>${each.ownedBy}</td>
  <td>${each.isElectric}</td>
  <td>${each.isTandem}</td>
</tr>`;
  });
}
//const foo = null ?? "default string"
