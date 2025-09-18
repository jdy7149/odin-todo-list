import { format, compareDesc } from "date-fns";

import Todo from './Todo';
import Project from './Project';
import Priority from "./Priority";
import dao from "./dao";

const printProjects = () => {
    projects.forEach(console.log);
};

const printTodos = () => {
    todos.forEach(console.log);
};

const addProject = ( name, description ) => {
    projects.push(new Project(name, description));
};

const removeProject = (id) => {
    const index = projects.findIndex((project) => project.id === id);

    if (index === -1) {
        console.log('Project not found.');
        return;
    }

    projects.splice(index, 1);
};

const addTodo = ( title, dueDate, priority, projectId, description ) => {
    todos.push(new Todo(title, dueDate, priority, projectId, description));
};

const removeTodo = (id) => {
    const index = todos.findIndex((todo) => todo.id === id);

    if (index === -1) {
        console.log('Todo not found.');
        return;
    }

    todos.splice(index, 1);
};

export default {
    printProjects,
    printTodos,
    addProject,
    removeProject,
    addTodo,
    removeTodo,
};

