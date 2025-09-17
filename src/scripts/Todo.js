export class Todo {
    constructor(title, dueDate, priority, project, description = '') {
        this.title = title;
        this.dueDate = dueDate;
        this.priority = priority;
        this.project = project;
        this.description = description;
    }
}