export default class Todo {
    constructor(title, dueDate, priority, projectId, description = '', isCompleted = false) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.dueDate = dueDate;
        this.priority = priority;
        this.projectId = projectId;
        this.description = description;
        this.isCompleted = isCompleted;
    }

    static fromJSON(obj) {
        const todo = new Todo(
            obj.title,
            obj.dueDate,
            obj.priority,
            obj.projectId,
            obj.description,
            obj.isCompleted,
        )

        todo.id = obj.id;

        return todo;
    }

    toggleComplete() {
        this.isCompleted = !this.isCompleted;
    }

}
