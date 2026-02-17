"use strict";

// const moms = 25;
const pris = 100;
let moms;

percentage(pris, (moms = "25"));

function percentage(pris, moms) {
  console.log(pris + (pris * moms) / 100);
}
