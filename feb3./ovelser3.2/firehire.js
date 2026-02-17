"use strict";
person3 = {
  firstName: "Harry",
  lastName: "Potter",
  hired: false,
};

person4 = {
  firstName: "Fred",
  lastName: "Weasley",
  hired: false,
};

console.log("person4", person4);
function hire(person) {
  person.hired = true;
}

function fireOrHire(action, person) {
  action(person);
}

// hire(person4):

fireOrHire(hire, person4);

console.log("person4", person4);
