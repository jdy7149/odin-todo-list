import { format, compareDesc } from "date-fns";

import Todo from './Todo';
import Project from './Project';
import dao from "./dao";

const removeTodosByProjectId = (projectId) => {
    const todos = dao.getTodos();
    
    const updatedTodos = todos.filter((todo) => todo.projectId !== projectId);
    dao.saveTodos(updatedTodos);
}

export default Object.freeze({
    addProject(name, description) {
        const projects = dao.getProjects();
        const project = new Project(name, description);

        projects.push(project);
        dao.saveProjects(projects);
    },
    updateProject(
        id,
        name,
        description,
    ) {
        const projects = dao.getProjects();

        const index = projects.findIndex((project) => project.id === id);

        if (index === -1) {
            console.log('Project not found');
            return;
        }

        const updatedProject = new Project(name, description);
        updatedProject.id = id;

        projects.splice(index, 1, updatedProject);
        dao.saveProjects(projects);
    },
    deleteProjectById(id) {
        const projects = dao.getProjects();

        const index = projects.findIndex((project) => project.id === id);

        if (index === -1) {
            console.log('Project not found');
            return;
        }

        projects.splice(index, 1);
        dao.saveProjects(projects);

        removeTodosByProjectId(id);
    },
    addTodo(
        title,
        dueDate,
        priority,
        projectId,
        description,
    ) {
        const todos = dao.getTodos();
        todos.push(new Todo(
            title,
            dueDate,
            priority,
            projectId,
            description,
        ));

        dao.saveTodos(todos);
    },
    findAllTodos() {
        return dao.getTodos();
    },
    findTodoById(id) {
        const todos = dao.getTodos();
        
        const todo = todos.find((todo) => todo.id === id);

        if (!todo) {
            console.log('Todo not found.');
            return null;
        }

        return todo;
    },
    deleteTodoById(id) {
        const todos = dao.getTodos();

        const index = todos.findIndex((todo) => todo.id === id);

        if (index === -1) {
            console.log('Todo not found.')
            return;
        }

        todos.splice(index, 1);
        dao.saveTodos(todos);
    },
});
