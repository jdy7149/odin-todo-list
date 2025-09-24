import service from "./service";

const projectList = document.querySelector('.projects-list');
const todoContainer = document.querySelector('.todo-container');
const contentHeader = document.querySelector('.content-header');

const generateProjectListItems = (projects) => {
  return projects.map((project) => {
    const li = document.createElement('li');
    li.textContent = project.name;

    li.addEventListener('click', () => {
      const todos = service.findTodosByProjectId(project.id);
      populateTodos(li.textContent, todos);
    });

    return li;
  });
};

const populateTodos = (headerText, todos) => {
  contentHeader.textContent = headerText;

  const todoItems = todos.map((todo) => {
    const todoDiv = document.createElement('div');
    todoDiv.classList.add('todo');

    const cb = document.createElement('input');
    cb.type = 'checkbox';

    if (todo.isCompleted) {
      cb.checked = true;
      todoDiv.classList.add('completed');
    }

    cb.addEventListener('change', () => {
      service.toggleCompleteById(todo.id);

      populateTodos(contentHeader.textContent, service.findTodosByProjectId(todo.projectId));
    });

    const titlePara = document.createElement('p');
    titlePara.textContent = todo.title;

    const dueDatePara = document.createElement('p');
    dueDatePara.textContent = todo.dueDate;

    todoDiv.appendChild(cb);
    todoDiv.appendChild(titlePara);
    todoDiv.appendChild(dueDatePara);

    return todoDiv;
  });

  todoContainer.replaceChildren(...todoItems);
};

const populateProjectList = () => {
  const projects = service.findAllProjects();

  const projectListItems = generateProjectListItems(projects);

  projectList.replaceChildren(...projectListItems);
};

export default Object.freeze({
  populateProjectList,
  populateTodos,
});

