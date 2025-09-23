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
}
