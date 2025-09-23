export default class Todo {
    constructor(title, dueDate, priority, projectId, description = '') {
        this.id = crypto.randomUUID();
        this.title = title;
        this.dueDate = dueDate;
        this.priority = priority;
        this.projectId = projectId;
        this.description = description;
        this.isCompleted = false;
    }

    static fromJSON(obj) {
        const todo = new Todo(
            obj.title,
            obj.dueDate,
            obj.priority,
            obj.projectId,
            obj.description,
        )

        todo.id = obj.id;
        todo.isCompleted = obj.isCompleted;

        return todo;
    }

    toggleComplete() {
        this.isCompleted = !this.isCompleted;
    }

}
