export default Object.freeze({
    getProjects() {
        return JSON.parse(localStorage.getItem('projects')) || [];
    },
    saveProjects(projects) {
        localStorage.setItem('projects', JSON.stringify(projects));
    },
    getTodos() {
        return JSON.parse(localStorage.getItem('todos')) || [];
    },
    saveTodos(todos) {
        localStorage.setItem('todos', JSON.stringify(todos));
    },
});
