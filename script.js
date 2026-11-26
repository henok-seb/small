"use strict";

/* =========================================================
   1. CONSTANTS + STATE
   "State" = all the data the UI depends on. We change the
   state, then call render() to redraw the screen from it.
   ========================================================= */
const STORAGE_KEY = "taskboard.tasks.v1";
const THEME_KEY = "taskboard.theme";
const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };

const state = {
  tasks: loadTasks(),   // array of { id, title, priority, due, done, createdAt }
  filter: "all",        // "all" | "active" | "done"
  query: "",            // search text
  sort: "created",      // "created" | "priority" | "due"
  editingId: null       // id of the task being edited, or null
};

/* Grab every element we need once, instead of searching the DOM repeatedly */
const els = {
  form: document.getElementById("task-form"),
  title: document.getElementById("task-input"),
  priority: document.getElementById("priority-input"),
  due: document.getElementById("due-input"),
  search: document.getElementById("search"),
  sort: document.getElementById("sort"),
  filters: document.querySelector(".filters"),
  list: document.getElementById("task-list"),
  empty: document.getElementById("empty"),
  summary: document.getElementById("summary"),
  count: document.getElementById("count"),
  clearDone: document.getElementById("clear-done"),
  theme: document.getElementById("theme-toggle")
}; 

/* =========================================================
   2. STORAGE (localStorage only holds strings, so we use JSON)
   try/catch protects us if storage is blocked or data is corrupt.
   ========================================================= */
function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
  } catch {
    /* storage unavailable: the app still works, just without saving */
  }
}

/* One function to call after ANY change: save, then redraw */
function commit() {
  saveTasks();
  render();
}

/* =========================================================
   3. ACTIONS (the only functions that change the data)
   ========================================================= */
function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function addTask(title, priority, due) {
  state.tasks.unshift({
    id: makeId(),
    title: title.trim(),
    priority,
    due: due || "",
    done: false,
    createdAt: Date.now()
  });
  commit();
}

function toggleTask(id) {
  const task = state.tasks.find((t) => t.id === id);
  if (task) task.done = !task.done;
  commit();
}

function deleteTask(id) {
  state.tasks = state.tasks.filter((t) => t.id !== id);
  commit();
}

function startEdit(id) {
  state.editingId = id;
  render();
}

function finishEdit(value) {
  const id = state.editingId;
  if (!id) return;                 // guard: already finished (avoids double runs)
  state.editingId = null;
  const task = state.tasks.find((t) => t.id === id);
  const clean = value.trim();
  if (task && clean) task.title = clean;   // ignore empty titles
  commit();
}

function cancelEdit() {
  state.editingId = null;
  render();
}

function clearCompleted() {
  state.tasks = state.tasks.filter((t) => !t.done);
  commit();
}

/* =========================================================
   4. DERIVED DATA (filter + search + sort, without touching state.tasks)
   ========================================================= */
function todayString() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function formatDue(due) {
  const [y, m, d] = due.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function compareTasks(a, b) {
  if (state.sort === "priority") {
    return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] || b.createdAt - a.createdAt;
  }
  if (state.sort === "due") {
    if (!a.due && !b.due) return b.createdAt - a.createdAt;
    if (!a.due) return 1;          // tasks without a date go last
    if (!b.due) return -1;
    return a.due.localeCompare(b.due);   // "YYYY-MM-DD" sorts correctly as text
  }
  return b.createdAt - a.createdAt;      // newest first
}

function getVisibleTasks() {
  const query = state.query.trim().toLowerCase();
  return state.tasks
    .filter((t) => {
      const matchesFilter =
        state.filter === "all" ||
        (state.filter === "active" && !t.done) ||
        (state.filter === "done" && t.done);
      return matchesFilter && t.title.toLowerCase().includes(query);
    })
    .sort(compareTasks);
}

/* =========================================================
   5. RENDERING (state -> DOM)
   We use textContent (never innerHTML) for user text, which
   prevents someone injecting HTML/JS through a task title.
   ========================================================= */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function createTaskElement(task) {
  const overdue = task.due && !task.done && task.due < todayString();

  const li = el("li", `task priority-${task.priority}${task.done ? " is-done" : ""}`);
  li.dataset.id = task.id;

  // Checkbox
  const check = el("input", "task__check");
  check.type = "checkbox";
  check.checked = task.done;
  check.setAttribute("aria-label", `Mark "${task.title}" as done`);

  // Body: title (or edit box) + meta line
  const body = el("div", "task__body");
  if (state.editingId === task.id) {
    const input = el("input", "task__edit");
    input.type = "text";
    input.value = task.title;
    input.maxLength = 120;
    input.setAttribute("aria-label", "Edit task title");
    body.append(input);
  } else {
    body.append(el("p", "task__title", task.title));
  }

  const meta = el("div", "task__meta");
  meta.append(el("span", "", `${task.priority} priority`));
  if (task.due) {
    meta.append(el("span", overdue ? "overdue" : "", overdue ? `Overdue · ${formatDue(task.due)}` : `Due ${formatDue(task.due)}`));
  }
  body.append(meta);

  // Action buttons (data-action tells the click handler what to do)
  const actions = el("div", "task__actions");
  const editBtn = el("button", "", "Edit");
  editBtn.type = "button";
  editBtn.dataset.action = "edit";
  const delBtn = el("button", "", "Delete");
  delBtn.type = "button";
  delBtn.dataset.action = "delete";
  actions.append(editBtn, delBtn);

  li.append(check, body, actions);
  return li;
}

function render() {
  const visible = getVisibleTasks();

  // Rebuild the list
  els.list.replaceChildren(...visible.map(createTaskElement));

  // Empty-state message depends on WHY the list is empty
  els.empty.hidden = visible.length > 0;
  if (!visible.length) {
    els.empty.textContent = state.tasks.length === 0
      ? "No tasks yet. Add your first one above."
      : "No tasks match your search or filter.";
  }

  // Summary + footer
  const total = state.tasks.length;
  const done = state.tasks.filter((t) => t.done).length;
  const left = total - done;
  els.summary.textContent = total ? `${done} of ${total} completed` : "Nothing planned yet";
  els.count.textContent = `${left} ${left === 1 ? "task" : "tasks"} left`;
  els.clearDone.disabled = done === 0;

  // Focus the edit box after it has been drawn
  const editInput = els.list.querySelector(".task__edit");
  if (editInput) {
    editInput.focus();
    editInput.select();
  }
}

/* =========================================================
   6. EVENTS
   Event delegation: ONE listener on the <ul> handles every task,
   even ones created later. We find which task using closest().
   ========================================================= */
els.form.addEventListener("submit", (e) => {
  e.preventDefault();                       // stop the page reloading
  if (!els.title.value.trim()) return;
  addTask(els.title.value, els.priority.value, els.due.value);
  els.form.reset();
  els.priority.value = "medium";            // reset() would also work; explicit is clearer
  els.title.focus();
});

els.list.addEventListener("change", (e) => {
  if (e.target.matches(".task__check")) {
    toggleTask(e.target.closest(".task").dataset.id);
  }
});

els.list.addEventListener("click", (e) => {
  const button = e.target.closest("button[data-action]");
  if (!button) return;
  const id = button.closest(".task").dataset.id;
  if (button.dataset.action === "delete") deleteTask(id);
  if (button.dataset.action === "edit") startEdit(id);
});

els.list.addEventListener("dblclick", (e) => {
  if (e.target.matches(".task__title")) startEdit(e.target.closest(".task").dataset.id);
});

els.list.addEventListener("keydown", (e) => {
  if (!e.target.matches(".task__edit")) return;
  if (e.key === "Enter") finishEdit(e.target.value);
  if (e.key === "Escape") cancelEdit();
});

els.list.addEventListener("focusout", (e) => {
  if (e.target.matches(".task__edit")) finishEdit(e.target.value);   // save when clicking away
});

els.search.addEventListener("input", (e) => {
  state.query = e.target.value;
  render();                                  // no need to save: search isn't stored
});

els.sort.addEventListener("change", (e) => {
  state.sort = e.target.value;
  render();
});

els.filters.addEventListener("click", (e) => {
  const chip = e.target.closest("[data-filter]");
  if (!chip) return;
  state.filter = chip.dataset.filter;
  els.filters.querySelectorAll(".chip").forEach((c) => {
    const active = c === chip;
    c.classList.toggle("is-active", active);
    c.setAttribute("aria-pressed", String(active));
  });
  render();
});

els.clearDone.addEventListener("click", clearCompleted);

/* =========================================================
   7. THEME (remember the choice, otherwise follow the system)
   ========================================================= */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch {}
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (systemDark ? "dark" : "light"));
}

els.theme.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem(THEME_KEY, next); } catch {}
});

/* =========================================================
   8. START
   ========================================================= */
initTheme();
render();