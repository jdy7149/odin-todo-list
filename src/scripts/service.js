import { format, compareDesc } from "date-fns";

import Todo from './Todo';
import Project from './Project';
import Data from "./Data";
import dao from "./dao";

const removeTodosByProjectId = (projectId) => {
    const todos = dao.getTodos();
    
    const updatedTodos = todos.filter((todo) => todo.projectId !== projectId);
    dao.saveTodos(updatedTodos);
}

const saveProject = (id, name, description) => {
    const projects = dao.getProjects();

    if (id === Data.CREATE){
        const project = new Project(name, description);
        projects.push(project);
    } else{
        const index = projects.findIndex((project) => project.id === id);

        if (index === -1) {
            console.log('Project not found. Failed to update project.');
            return;
        }

        const updatedProject = new Project(name, description);
        updateProject.id = id;
        projects.splice(index, 1, updateProject);
    }
    
    dao.saveProjects(projects);
};

const deleteProjectById = (id) => {
    const projects = dao.getProjects();

    const index = projects.findIndex((project) => project.id === id);

    if (index === -1) {
        console.log('Project not found');
        return;
    }

    projects.splice(index, 1);
    dao.saveProjects(projects);

    removeTodosByProjectId(id);
};

const addTodo = (
    title,
    dueDate,
    priority,
    projectId,
    description,
) => {
    const todos = dao.getTodos();
    todos.push(new Todo(
        title,
        dueDate,
        priority,
        projectId,
        description,
    ));

    dao.saveTodos(todos);
};

const findAllTodos = () => {
    return dao.getTodos();
};

const findTodoById = (id) => {
    const todos = dao.getTodos();
    
    const todo = todos.find((todo) => todo.id === id);

    if (!todo) {
        console.log('Todo not found.');
        return null;
    }

    return todo;
};

const findTodosByProjectId = (projectId) => {
    const todos = dao.getTodos();

    return todos.filter((todo) => todo.projectId === projectId);
};

const deleteTodoById = (id) => {
    const todos = dao.getTodos();

    const index = todos.findIndex((todo) => todo.id === id);

    if (index === -1) {
        console.log('Todo not found.')
        return;
    }

    todos.splice(index, 1);
    dao.saveTodos(todos);
};



export default Object.freeze({
    
});
