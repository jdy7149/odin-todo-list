import service from "./service";
import Priority from "./Priority";

const projectList = document.querySelector('.projects-list');
const todoContainer = document.querySelector('.todo-container');
const contentHeader = document.querySelector('.content-header');
const addProjectModal = document.querySelector('#addProjectModal');
const projectForm = document.querySelector('#projectForm');
const addTodoModal = document.querySelector('#addTodoModal');
const todoForm = document.querySelector('#todoForm');

const populateTodos = (todos) => {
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

      populateTodos(service.findTodosByProjectId(todo.projectId));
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

const generateProjectListItems = (projects) => {
  return projects.map((project) => {
    const li = document.createElement('li');
    li.textContent = project.name;

    li.addEventListener('click', () => {
      const todos = service.findTodosByProjectId(project.id);
      contentHeader.textContent = project.name;
      populateTodos(todos);
    });

    return li;
  });
};

const populateProjectList = () => {
  const projects = service.findAllProjects();

  const projectListItems = generateProjectListItems(projects);

  projectList.replaceChildren(...projectListItems);
};

document.querySelectorAll('.tasks li').forEach((listItem) => listItem.addEventListener('click', (evt) => {
  const selectedItem = evt.target;

  contentHeader.textContent = selectedItem.textContent;
  populateProjectList();
  populateTodos(service[selectedItem.id]());
}));

// Project modal
document.querySelector('#createProject').addEventListener('click', () => {
  addProjectModal.showModal();
});

projectForm.addEventListener('submit', (evt) => {
  evt.preventDefault();
  
  const data = new FormData(projectForm);

  service.saveProject(data.get('id'), data.get('name'), data.get('project-description'));
  addProjectModal.close();
  populateProjectList();
});

// Todo modal
document.querySelector('#addTask').addEventListener('click', () => {
  const priorityDropdown = addTodoModal.querySelector('#priority');
  
  for (const prop in Priority) {
    const opt = document.createElement('option');
    opt.textContent = Priority[prop];
    opt.value = Priority[prop];
    priorityDropdown.appendChild(opt);
  }

  const projectDropdown = addTodoModal.querySelector('#projectId');

  service.findAllProjects().forEach((project) => {
    const opt = document.createElement('option');
    opt.textContent = project.name;
    opt.value = project.id;
    projectDropdown.appendChild(opt);
  });

  addTodoModal.showModal();
});

todoForm.addEventListener('submit', (evt) => {
  evt.preventDefault();

  const data = new FormData(todoForm);

  service.saveTodo(
    data.get('id'),
    data.get('title'),
    data.get('dueDate'),
    data.get('priority'),
    data.get('projectId'),
    data.get('todo-description'),
  );

  populateProjectList();
  addTodoModal.close();

  // TODO: Refresh todos
});

// Close modal
document.querySelectorAll('.cancel').forEach((btn) => {
  btn.addEventListener('click', () => {
    const dialog = btn.closest('dialog');
    dialog?.close();
  });
});

// Reset modal form when closed
document.querySelectorAll('dialog').forEach((modal) => {
  modal.addEventListener('close', (evt) => {
    modal.querySelector('form')?.reset();
    
    if (evt.target.id === 'addTodoModal') {
      addTodoModal.querySelector('#priority').replaceChildren();
      addTodoModal.querySelector('#projectId').replaceChildren();
    }
  });
});

export default Object.freeze({
  populateProjectList,
  populateTodos,
});

