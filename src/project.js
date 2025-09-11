import { fromPlainTodo } from "./todo";

export default function Project(name) {
    const project = {
        id: Date.now() + Math.random().toString(36).slice(2, 7),
        name,
        todos: [],

        addTodo(todo) {
            this.todos.push(todo);
        },

        removeTodoById(todoId) {
            this.todos = this.todos.filter((t) => t.id !== todoId);
        },

        getTodoIndex(todoId) {
            return this.todos.findIndex((t) => t.id === todoId);
        },

        updateTodo(todoId, newData) {
            const idx = this.getTodoIndex(todoId);
            if (idx === -1) return false;
            this.todos[idx] = { ...this.todos[idx], ...newData };
            return true;
        },
    };

    return project;
}

export function fromPlainProject(obj) {
    const p = Project(obj.name || "Untitled");
    p.id = obj.id || p.id;
    p.todos = (obj.todos || []).map(fromPlainTodo);
    return p;
}
