localStorage.setItem('projects', JSON.stringify([]));
localStorage.setItem('todos', JSON.stringify([]));

const getProjects = () => JSON.parse(localStorage.getItem('projects'));
const setProjects = (projects) => {
    localStorage.setItem('projects', JSON.stringify(projects));
};

const getTodos = () => JSON.parse(localStorage.getItem('todos'));
const setTodos = (todos) => {
    localStorage.setItem('todos', todos);
};
