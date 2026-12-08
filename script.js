const STORAGE_KEY = "todo-tasks";
const THEME_KEY = "todo-theme";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const search = document.getElementById("search-input");
const todoList =document.getElementById("todo-list");
const doneList = document.getElementById("done-list");
const todoEmpty = document.getElementById("todo-empty");
const doneEmpty = document.getElementById("done-empty");
const themeToggle = document.getElementById("theme-toggle");

let tasks = load();

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  todoList.textContent = "";
  doneList.textContent = "";
  const query = search.value.trim().toLowerCase();
  const matches = (t) => t.text.toLowerCase().includes(query);
  for (const task of tasks.filter(matches)) {
    const li = document.createElement("li");
    li.classList.toggle("done", task.done);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Mark done");
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      save();
      render();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    const del = document.createElement("button");
    del.type = "button";
    del.className = "delete";
    del.setAttribute("aria-label", "Delete task");
    del.title = "Delete";
    const ns = "http://www.w3.org/2000/svg";
    const icon = document.createElementNS(ns, "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("aria-hidden", "true");
    const p = document.createElementNS(ns, "path");
    p.setAttribute("d", "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5");
    icon.append(p);
    del.append(icon);
    del.addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      save();
      render();
    });

    li.append(checkbox, text, del);
    (task.done ? doneList : todoList).append(li);
  }

  const hasTodo = tasks.some((t) => !t.done && matches(t));
  const hasDone = tasks.some((t) => t.done && matches(t));
  todoEmpty.hidden = hasTodo;
  doneEmpty.hidden = hasDone;
  if (query) {
    todoEmpty.textContent = "No matching unfinished tasks.";
    doneEmpty.textContent = "No matching completed tasks.";
  } else {
    todoEmpty.textContent = tasks.length
      ? "Add another task to keep the momentum going."
      : "Add your first task and get started!";
    doneEmpty.textContent = "Finished tasks will show up here.";
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now() + Math.random(), text, done: false });
  save();
  render();
  input.value = "";
  input.focus();
});

search.addEventListener("input", render);

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
  );
}

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {}
});

applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");

render();
