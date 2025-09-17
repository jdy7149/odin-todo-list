export class Project {
    #todos = [];

    constructor(name) {
        this.name = name;
    }

    addTodos(...todos) {
        this.#todos.push(...todos);
    }
}