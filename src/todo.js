// factory for creating todo items
export default function Todo(
    title,
    description = "",
    dueDate = "",
    priority = "medium",
    completed = false
) {
    return {
        id: Date.now() + Math.random().toString(36).slice(2, 7),
        title,
        description,
        dueDate,
        priority,
        completed,
    };
}

// helper to rehydrate a plain object back into a Todo-like object
export function fromPlainTodo(obj) {
    return {
        id: obj.id || Date.now() + Math.random().toString(36).slice(2, 7),
        title: obj.title || "",
        description: obj.description || "",
        dueDate: obj.dueDate || "",
        priority: obj.priority || "Medium",
        completed: !!obj.completed,
    };
}
