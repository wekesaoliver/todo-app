import { fromPlainProject } from "./project";

const STORAGE_KEY = "todo-projects";

export function saveProjects(projects) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export function loadProjects() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return []; // nothing saved yet
    try {
        const arr = JSON.parse(raw);
        return arr.map(fromPlainProject);
    } catch (e) {
        console.error("Error parsing storage data", e);
        return [];
    }
}
