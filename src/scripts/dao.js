export default Object.freeze({
    getProjects() {
        return JSON.parse(localStorage.getItem('projects')) || [];
    },
    setProjects(projects) {
        localStorage.setItem('projects', JSON.stringify(projects));
    },
    getTodos() {
        return JSON.parse(localStorage.getItem('todos')) || [];
    },
    setTodos(todos) {
        localStorage.setItem('todos', JSON.stringify(todos));
    },
});
