import "./style.css";

import Project from "./project";
import Todo from "./todo";
import { saveProjects, loadProjects } from "./storage";
import { renderProjects, renderTodos } from "./ui";

let projects = loadProjects();
if (!Array.isArray(projects) || projects.length === 0) {
    projects = [Project("Inbox")];
    saveProjects(projects);
}

let currentProject = projects[0];
let currentEditingTodoId = null;

function ensureTodoListContainer() {
    const host = document.getElementById("todos-list");
    if (host && !document.getElementById("todo-list")) {
        const ul = document.createElement("ul");
        ul.id = "todo-list";
        host.appendChild(ul);
    }
}

function updateCurrentProjectName() {
    const title = document.getElementById("current-project-name");
    if (title) title.textContent = currentProject ? currentProject.name : "";
}

function openDetails(todoId) {
    if (!currentProject) return;
    const todo = currentProject.todos.find((t) => t.id === todoId);
    if (!todo) return;
    currentEditingTodoId = todoId;

    const panel = document.getElementById("todo-details");
    const title = document.getElementById("detail-title");
    const desc = document.getElementById("detail-desc");
    const due = document.getElementById("detail-duedate");
    const priority = document.getElementById("detail-priority");
    const completed = document.getElementById("detail-completed");

    if (title) title.value = todo.title || "";
    if (desc) desc.value = todo.description || "";
    if (due) due.value = todo.dueDate || "";
    if (priority) priority.value = todo.priority || "Medium";
    if (completed) completed.checked = !!todo.completed;

    if (panel) panel.classList.remove("hidden");
}

function closeDetails() {
    const panel = document.getElementById("todo-details");
    if (panel) panel.classList.add("hidden");
    currentEditingTodoId = null;
}

function saveDetails() {
    if (!currentProject || !currentEditingTodoId) return;

    const title = document.getElementById("detail-title");
    const desc = document.getElementById("detail-desc");
    const due = document.getElementById("detail-duedate");
    const priority = document.getElementById("detail-priority");
    const completed = document.getElementById("detail-completed");

    const newData = {
        title: title ? title.value.trim() : "",
        description: desc ? desc.value : "",
        dueDate: due ? due.value : "",
        priority: priority ? priority.value : "Medium",
        completed: completed ? !!completed.checked : false,
    };

    currentProject.updateTodo(currentEditingTodoId, newData);
    saveProjects(projects);
    ensureTodoListContainer();
    renderTodos(currentProject, updateTodo, deleteTodo, openDetails);
    closeDetails();
}

function selectProject(id) {
    const found = projects.find((p) => p.id === id);
    if (found) currentProject = found;
    updateCurrentProjectName();
    ensureTodoListContainer();
    renderTodos(currentProject, updateTodo, deleteTodo, openDetails);
}

function updateTodo(todoId, newData) {
    if (!currentProject) return;
    currentProject.updateTodo(todoId, newData);
    saveProjects(projects);
    ensureTodoListContainer();
    renderTodos(currentProject, updateTodo, deleteTodo, openDetails);
}

function deleteTodo(todoId) {
    if (!currentProject) return;
    currentProject.removeTodoById(todoId);
    saveProjects(projects);
    ensureTodoListContainer();
    renderTodos(currentProject, updateTodo, deleteTodo, openDetails);
}

function bindProjectCreation() {
    const btn = document.getElementById("new-project-btn");
    const input = document.getElementById("new-project-name");
    if (!btn) return;
    btn.onclick = () => {
        const name = (input && input.value ? input.value : "").trim();
        if (!name) return;
        const p = Project(name);
        projects.push(p);
        saveProjects(projects);
        renderProjects(projects, selectProject);
        // auto-select the newly created project
        selectProject(p.id);
        if (input) input.value = "";
    };
}

function bindTodoCreation() {
    const addBtn = document.getElementById("add-todo");
    if (!addBtn) return;
    const titleEl = document.getElementById("todo-title");
    const dueEl = document.getElementById("todo-duedate");
    const priorityEl = document.getElementById("todo-priority");

    addBtn.onclick = () => {
        if (!currentProject) return;
        const title = (titleEl && titleEl.value ? titleEl.value : "").trim();
        if (!title) return;
        const dueDate = dueEl && dueEl.value ? dueEl.value : "";
        const priority =
            priorityEl && priorityEl.value ? priorityEl.value : "Medium";

        const todo = Todo(title, "", dueDate, priority, false);
        currentProject.addTodo(todo);
        saveProjects(projects);
        ensureTodoListContainer();
        renderTodos(currentProject, updateTodo, deleteTodo, openDetails);
        if (titleEl) titleEl.value = "";
    };
}

function bindDetailsPanel() {
    const saveBtn = document.getElementById("save-todo");
    const deleteBtn = document.getElementById("delete-todo");
    const closeBtn = document.getElementById("close-details");

    if (saveBtn) saveBtn.onclick = saveDetails;
    if (deleteBtn)
        deleteBtn.onclick = () => {
            if (!currentProject || !currentEditingTodoId) return;
            deleteTodo(currentEditingTodoId);
            closeDetails();
        };
    if (closeBtn) closeBtn.onclick = closeDetails;
}

function initialRender() {
    ensureTodoListContainer();
    renderProjects(projects, selectProject);
    updateCurrentProjectName();
    renderTodos(currentProject, updateTodo, deleteTodo, openDetails);
}

function boot() {
    bindProjectCreation();
    bindTodoCreation();
    bindDetailsPanel();
    initialRender();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
} else {
    boot();
}
