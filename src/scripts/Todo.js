export default class Todo {
    #id = crypto.randomUUID();

    constructor(title, dueDate, priority, projectId, description = '') {
        this.title = title;
        this.dueDate = dueDate;
        this.priority = priority;
        this.projectId = projectId;
        this.description = description;
    }

    get id() {
        return this.#id;
    }
}
