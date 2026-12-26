let addButton = document.querySelector(".add");
let textField = document.querySelector(".input");
let tasksContainer = document.querySelector(".tasks");

let tasksArray = JSON.parse(localStorage.getItem("tasks")) || [];

if (tasksArray.length > 0) {
  tasksArray.forEach((task) => {
    addTaskToContainer(task);
  });
}

addButton.addEventListener("click", (e) => {
  e.preventDefault();
  if (textField.value.trim() != "") {
    createTask(textField.value.trim());
    textField.value = "";
  }
});

function saveToLocalStorage(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function createTask(taskName) {
  let task = {
    id: Date.now(),
    title: taskName,
    isDone: "no",
  };
  tasksArray.push(task);
  saveToLocalStorage(tasksArray);
  addTaskToContainer(task);
}

function addTaskToContainer(task) {
  let div = document.createElement("div");
  div.classList.add(task.isDone);
  div.addEventListener("click", () => {
    changeStatus(div, task);
  });

  let title = document.createElement("p");
  title.textContent = task.title;

  let deleteButton = document.createElement("button");
  deleteButton.textContent = "delete";
  deleteButton.addEventListener("click", () => {
    deleteTask(task.id);
    div.remove();
  });

  div.appendChild(title);
  div.appendChild(deleteButton);
  tasksContainer.appendChild(div);
}

function deleteTask(taskId) {
  tasksArray = tasksArray.filter((task) => task.id != taskId);
  saveToLocalStorage(tasksArray);
}

function changeStatus(div, task) {
  tasksArray = tasksArray.map((elemnt) => {
    if (elemnt.id == task.id) {
      elemnt.isDone = elemnt.isDone === "no" ? "yes" : "no";
      div.className = elemnt.isDone; 
    }
    return elemnt;
  });

  saveToLocalStorage(tasksArray);
}
