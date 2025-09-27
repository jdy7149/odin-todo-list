import Priority from "./Priority";
import Project from "./Project";
import ProjectCategory from "./ProjectCategory";
import Todo from "./Todo";

const dao = Object.freeze({
    getProjects() {
        return JSON.parse(localStorage.getItem('projects')) || [];
    },
    saveProjects(projects) {
        localStorage.setItem('projects', JSON.stringify(projects));
    },
    getTodos() {
        const todos = JSON.parse(localStorage.getItem('todos')) || [];

        return todos.map((todo) => Todo.fromJSON(todo));
    },
    saveTodos(todos) {
        localStorage.setItem('todos', JSON.stringify(todos));
    },
});
        
// Initial data
if (dao.getProjects().length === 0) {
    const defaultProject = new Project(ProjectCategory.DEFAULT);
    defaultProject.id = ProjectCategory.DEFAULT; 
    localStorage.setItem('projects', JSON.stringify([defaultProject]));
}

if (dao.getTodos().length === 0) {
    localStorage.setItem('todos', JSON.stringify([
        new Todo('example1', '2024-01-01', Priority.HIGH, ProjectCategory.DEFAULT, 'description1'),
        new Todo('example2', '2024-06-22', Priority.MEDIUM, ProjectCategory.DEFAULT, 'description2'),
        new Todo('example3', '2025-03-23', Priority.LOW, ProjectCategory.DEFAULT, 'description3'),
    ]));
}

export default dao;

