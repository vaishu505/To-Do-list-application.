const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

loadTasks();

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){
  if(e.key === "Enter"){
    addTask();
  }
});

function addTask(){

  const taskText = taskInput.value.trim();

  if(taskText === ""){
    alert("Please enter a task");
    return;
  }

  createTaskElement(taskText);

  saveTask(taskText);

  taskInput.value = "";
}

function createTaskElement(taskText, completed = false){

  const li = document.createElement("li");

  if(completed){
    li.classList.add("completed");
  }

  li.innerHTML = `
    <span>${taskText}</span>
    <button class="delete-btn">Delete</button>
  `;

  li.addEventListener("click", function(e){

    if(e.target.tagName !== "BUTTON"){
      li.classList.toggle("completed");
      updateLocalStorage();
    }
  });

  li.querySelector(".delete-btn").addEventListener("click", function(){

    li.remove();
    updateLocalStorage();
  });

  taskList.appendChild(li);
}

function saveTask(task){

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.push({
    text: task,
    completed: false
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks(){

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach(task => {
    createTaskElement(task.text, task.completed);
  });
}

function updateLocalStorage(){

  const tasks = [];

  document.querySelectorAll("li").forEach(li => {

    tasks.push({
      text: li.querySelector("span").innerText,
      completed: li.classList.contains("completed")
    });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}