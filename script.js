const themeToggle = document.getElementById("themeToggle");
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const clearCompleted = document.getElementById("clearCompleted");
const filterButtons = document.querySelectorAll("[data-filter]");

let currentFilter = "all";

// Load saved tasks, or start with an empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks to the browser
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display all tasks
function displayTasks() {
  taskList.innerHTML = "";
  let filteredTasks = tasks;

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      currentFilter = button.dataset.filter;

      updateFilterButtons();

      displayTasks();
    });
  });
  filteredTasks.forEach(function (task) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    const span = document.createElement("span");
    span.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    // Show completed style
    if (task.completed) {
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
    }

    // Complete / uncomplete task
    checkbox.addEventListener("change", function () {
      tasks[index].completed = checkbox.checked;

      saveTasks();
      displayTasks();
    });

    deleteButton.addEventListener("click", function () {
      tasks = tasks.filter(function (item) {
        return item !== task;
      });

      saveTasks();
      displayTasks();
    });
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

    taskList.appendChild(li);
  });
}

// Add new task
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    return;
  }

  const newTask = {
    text: taskText,
    completed: false,
  };

  tasks.push(newTask);

  saveTasks();
  displayTasks();

  taskInput.value = "";
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});
clearCompleted.addEventListener("click", function () {
  tasks = tasks.filter(function (task) {
    return task.completed === false;
  });

  saveTasks();
  displayTasks();
});
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;

    displayTasks();
  });
});
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "Light Mode";
}
themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  const darkModeOn = document.body.classList.contains("dark-mode");

  if (darkModeOn) {
    themeToggle.textContent = "Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "Dark Mode";
    localStorage.setItem("theme", "light");
  }
});
displayTasks();
function updateFilterButtons() {
  filterButtons.forEach(function (button) {
    if (button.dataset.filter === currentFilter) {
      button.classList.add("active-filter");
    } else {
      button.classList.remove("active-filter");
    }
  });
}
