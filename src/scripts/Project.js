export default class Project {
    #id = crypto.randomUUID();

    constructor(name, description = '') {
        this.name = name;
        this.description = description;
    }

    get id() {
        return this.#id;
    }
}
