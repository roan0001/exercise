"use strict";
let txt = " det gik egentligt godt";
console.log("txt", txt);
const txtArr = txt.split("");
//txt = txt.replaceAll ("");
console.log("txtArr", txtArr);

const return_arr = [];
txtArr.forEach((letter, i, arr) => {
  if (arr[i] !== " " || arr[i + 1] !== " ") {
    return_arr.push(arr[i]);
  }
});
console.log(return_arr.join(""));
