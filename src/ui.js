//only cares about showing things
import { saveProjects } from "./storage";

function createElement(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
}

export function renderProjects(projects, onSelectProject) {
    const list = document.getElementById("projects-list");
    list.innerHTML = "";
    projects.forEach((p) => {
        const li = createElement("li", "project-item", p.name);
        li.onclick = () => onSelectProject(p.id);
        list.appendChild(li);
    });
}

export function renderTodos(project, onUpdate, onDelete, onOpenDetails) {
    const list = document.getElementById("todo-list");
    list.innerHTML = "";
    if (!project) return;
    project.todos.forEach((todo) => {
        const li = createElement(
            "li",
            `todo-item priority-${(todo.priority || '').toLowerCase()}`
        );
        const title = createElement("span", "todo-title", todo.title);
        const due = createElement("span", "todo-due", todo.dueDate);
        const delBtn = createElement("button", "delete-btn", "Delete");

        delBtn.onclick = () => {
            onDelete(todo.id);
            saveProjects([project]);
        };

        title.onclick = () => {
            if (typeof onOpenDetails === "function") {
                onOpenDetails(todo.id);
            }
        };

        li.appendChild(title);
        li.appendChild(due);
        li.appendChild(delBtn);
        list.appendChild(li);
    });
}
