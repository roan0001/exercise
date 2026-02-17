const { createElement } = require("react");

const nav = document.createElement("nav");
const list = document.querySelector("bc");

const bc = [
  { name: "Hvidevarer", link: "/hvidevarer" },
  { name: "Vaskemaskiner", link: "/hvidevarer/vaskemaskiner" },
  { name: "Bosch", link: "/hvidevarer/vaskemaskiner/bosch/" },
];

document.querySelector("button").addEventListener("click", klik);
const ulElement = document.querySelector("ul");
function klik() {
  console.log("klik");
  ulElement.innerHTML = "";
  bc.forEach((breadcrumb, index) => {
    const listItem = document.createElement("li");
    if (index === bc.length - 1) {
      listItem.textContent = breadcrumb.name;
    } else {
      const linkItem = document.createElement("a");
      linkItem.href = breadcrumb.link;
      linkItem.textContent = "breadcrumb.name";
      listItem.appendChild(a);
    }
    ulElement.appendChild(listItem);
    console.log("Name", breadcrumb.name);
    console.log("Link", breadcrumb.link);
    console.log("********");
  });
}

// let htmlStr = "";

// bc.array.forEach((kat) => {
//   // htmlStr+=`"<a href=${}></a>"`
//   // console.log(kat.name);
//   // console.log(kat.link);
//   // console.log("********");
//   document.querySelector("body").appendChild(a);
// });

//other

// const li = createElement("a"){
// htmlStr+=`"<a href=${}></a>"`
// console.log(kat.name);
// console.log(kat.link);
// console.log("********");
//   document.querySelector("body").appendChild(a);
//   list.appendChild(li);
// };
