import { isToday, isThisWeek } from "date-fns";

import Todo from './Todo';
import Project from './Project';
import Data from "./Data";
import dao from "./dao";

const removeTodosByProjectId = (projectId) => {
    const todos = dao.getTodos();
    
    const updatedTodos = todos.filter((todo) => todo.projectId !== projectId);
    dao.saveTodos(updatedTodos);
};

// Functions for project
const saveProject = (id, name, description) => {
    const projects = dao.getProjects();

    if (id === Data.CREATE){
        projects.push(new Project(name, description));
    } else{
        const index = projects.findIndex((project) => project.id === id);

        if (index === -1) {
            console.log('Project not found. Failed to update project.');
            return;
        }

        const updatedProject = new Project(name, description);
        updatedProject.id = id;
        projects.splice(index, 1, updatedProject);
    }
    
    dao.saveProjects(projects);
};

const findAllProjects = () => {
    return dao.getProjects();
};

const findProjectById = (id) => {
    const projects = dao.getProjects();

    const result = projects.find((project) => project.id === id);

    if (!result) {
        console.log('Project not found.');
        return null;
    }

    return result;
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

// Functions for todo
const saveTodo = (
    id,
    title,
    dueDate,
    priority,
    projectId,
    description,
) => {
    const todos = dao.getTodos();

    if (id === Data.CREATE) {
        todos.push(new Todo(
            title,
            dueDate,
            priority,
            projectId,
            description,
        ));
    } else {
        const index = todos.findIndex((todo) => todo.id === id);

        if (index === -1) {
            console.log('Todo not found. Failed to update todo.');
            return;
        }

        const updatedTodo = new Todo(
            title, 
            dueDate,
            priority,
            projectId,
            description,
        );
        updatedTodo.id = id;
        todos.splice(index, 1, updatedTodo);
    }

    dao.saveTodos(todos);
};

const findAllTodos = () => {
    return dao.getTodos();
};

const findTodoById = (id) => {
    const todos = dao.getTodos();
    
    const result = todos.find((todo) => todo.id === id);

    if (!result) {
        console.log('Todo not found.');
        return null;
    }

    return result;
};

const toggleCompleteById = (id) => {
    const todos = dao.getTodos();

    const target = todos.find((todo) => todo.id === id);

    target?.toggleComplete();

    dao.saveTodos(todos);
};

const findTodayTodos = () => {
    const todos = dao.getTodos();

    return todos.filter((todo) => isToday(todo.dueDate));
};

const findWeekTodos = () => {
    const todos = dao.getTodos();

    return todos.filter((todo) => isThisWeek(todo.dueDate));
};

const findCompletedTodos = () => {
    const todos = dao.getTodos();
    return todos.filter((todo) => todo.isCompleted);
}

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
    saveProject,
    findAllProjects,
    findProjectById,
    deleteProjectById,
    saveTodo,
    findAllTodos,
    findTodoById,
    toggleCompleteById,
    findTodayTodos,
    findWeekTodos,
    findCompletedTodos,
    findTodosByProjectId,
    deleteTodoById,
});

