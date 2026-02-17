const todoTxt = document.querySelector("#todo_txt");
const submitBtn = document.querySelector(".submit_btn");
const todoContainer = document.querySelector(".todo_container");
//det er til vores tasks. når vi laver nye todo punkter
const taskArr = [];

submitBtn.addEventListener("click", createNewTask);

function createNewTask() {
  console.log("create new task");
  //new task der er tom.
  //https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID
  const newTask = { txt: todoTxt.value, isDone: false, id: self.crypto.randomUUID() };
  // todoTxt value gør at vi kan nu skrive i feltet og det vil komme i consol
  taskArr.push(newTask);
  //   console.log("taskArr", taskArr);
  showTasks();
}

//en funktion der viser vores ting
function showTasks() {
  todoContainer.innerHTML = "";
  taskArr.forEach((task) => {
    const li = document.createElement("li");
    // add af checkbox til task tekst
    li.innerHTML = `<h4>${task.txt}</h4><input type="checkBox" id="checkBox" ${task.isDone ? "checked" : " "}/>`;
    //vi skal have sat sammen, så "checked" vil forblive på når vi tjekker dem af. det kommer på efter id="checkBox"
    const checkBox = li.querySelector("#checkBox");
    //der puttes en annonym function til click. kan også skrives function(){}
    checkBox.addEventListener("click", (evt) => {
      //https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
      evt.preventDefault();
      task.isDone = !task.isDone;
      showTasks();
    });
    console.log(checkBox);
    todoContainer.appendChild(li);

    console.log("TASK", task);
  });
}
