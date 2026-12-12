import { addTask, toggleTask, deleteTask, countActiveTasks, clearCompletedTasks } from "./src/taskLogic.js";

const STORAGE_KEY = "taskflow-tasks";
const input = document.querySelector("#task-input");
const addButton = document.querySelector("#add-button");
const taskList = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");
const errorMessage = document.querySelector("#error-message");
const counter = document.querySelector("#task-counter");
const completedCount = document.querySelector("#completed-count");
const clearCompletedButton = document.querySelector("#clear-completed");
const today = document.querySelector("#today");
let tasks = loadTasks();
let currentFilter = "all";

today.textContent = new Intl.DateTimeFormat("en", { weekday: "long", month: "short", day: "numeric" }).format(new Date());

function loadTasks() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []; }
  catch { return []; }
}
function saveTasks() { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
function showError(message = "") { errorMessage.textContent = message; }

function renderTasks() {
  taskList.innerHTML = "";
  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  visibleTasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Complete ${task.title}`);
    checkbox.addEventListener("change", () => {
      tasks = toggleTask(tasks, task.id);
      saveTasks();
      renderTasks();
    });

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const removeButton = document.createElement("button");
    removeButton.className = "delete-button";
    removeButton.type = "button";
    removeButton.textContent = "×";
    removeButton.setAttribute("aria-label", `Delete ${task.title}`);
    removeButton.addEventListener("click", () => {
      tasks = deleteTask(tasks, task.id);
      saveTasks();
      renderTasks();
    });

    item.append(checkbox, title, removeButton);
    taskList.append(item);
  });

  const completed = tasks.length - countActiveTasks(tasks);
  counter.textContent = `${countActiveTasks(tasks)} tasks left`;
  completedCount.textContent = `${completed} completed`;
  emptyState.hidden = visibleTasks.length > 0;
  clearCompletedButton.disabled = completed === 0;
}

function handleAddTask() {
  try {
    tasks = addTask(tasks, input.value);
    input.value = "";
    showError();
    saveTasks();
    renderTasks();
    input.focus();
  } catch (error) {
    showError(error.message);
  }
}

addButton.addEventListener("click", handleAddTask);
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") handleAddTask();
});
document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    document.querySelectorAll(".filter").forEach((filter) => filter.classList.toggle("active", filter === button));
    renderTasks();
  });
});
clearCompletedButton.addEventListener("click", () => {
  tasks = clearCompletedTasks(tasks);
  saveTasks();
  renderTasks();
});

renderTasks();
