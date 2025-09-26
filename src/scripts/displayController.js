import service from "./service";
import Priority from "./Priority";

const projectList = document.querySelector('.projects-list');
const todoContainer = document.querySelector('.todo-container');
const contentHeader = document.querySelector('.content-header');
const addProjectModal = document.querySelector('#addProjectModal');
const projectForm = document.querySelector('#projectForm');
const addTodoModal = document.querySelector('#addTodoModal');
const todoForm = document.querySelector('#todoForm');

let refreshDisplay = () => {};

// Todos
const populateTodoDropdown = () => {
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
};

const openTodoDetail = (id) => {
  const todo = service.findTodoById(id);

  if (!todo) {
    window.alert('Todo not found.');
    return;
  }

  populateTodoDropdown();

  const fieldMap = {
    '#todo-id': 'id',
    '#title': 'title',
    '#dueDate': 'dueDate',
    '#priority': 'priority',
    '#projectId': 'projectId',
    '#todo-description': 'description'
  };

  for (const [selector, key] of Object.entries(fieldMap)) {
    document.querySelector(selector).value = todo[key];
  }

  addTodoModal.showModal();
};

const generateTodoListItem = (todo) => {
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

    todoDiv.append(cb, titlePara, dueDatePara);

    todoDiv.addEventListener('click', () => {
      openTodoDetail(todo.id);
    });

    return todoDiv;
};

const populateTodos = (todos) => {
  const todoItems = todos.map(generateTodoListItem);

  todoContainer.replaceChildren(...todoItems);
};

// Projects
const openProjectDetail = (id) => {
  const project = service.findProjectById(id);

  const fieldMap = {
    '#name': 'name',
    '#project-description': 'description',
    '#project-id': 'id',
  }

  for (const [selector, key] of Object.entries(fieldMap)) {
    addProjectModal.querySelector(selector).value = project[key];
  }

  addProjectModal.showModal();
};

const generateProjectListItem = (project) => {
  const li = document.createElement('li');
  li.textContent = project.name;

  li.addEventListener('click', () => {
    refreshDisplay = () => {
      populateProjectList();

      contentHeader.textContent = project.name;
      const todos = service.findTodosByProjectId(project.id);
      populateTodos(todos);
    };

    refreshDisplay();
  });

  return li;
};

const populateProjectList = () => {
  const projects = service.findAllProjects();

  const projectListItems = projects.map(generateProjectListItem);

  projectList.replaceChildren(...projectListItems);
};

// Events
document.querySelectorAll('.tasks li').forEach((listItem) => listItem.addEventListener('click', (evt) => {
  const selectedItem = evt.target;

  refreshDisplay = () => {
    populateProjectList();
    contentHeader.textContent = selectedItem.textContent;
    const todos = service[selectedItem.id]();
    populateTodos(todos);
  };

  refreshDisplay();
}));

// Project modal
document.querySelector('#createProject').addEventListener('click', () => {
  addProjectModal.showModal();
});

projectForm.addEventListener('submit', (evt) => {
  evt.preventDefault();
  
  const data = new FormData(projectForm);

  service.saveProject(data.get('project-id'), data.get('name'), data.get('project-description'));
  addProjectModal.close();
  populateProjectList();
});

// Todo modal
document.querySelector('#addTask').addEventListener('click', () => {
  populateTodoDropdown();

  addTodoModal.showModal();
});

todoForm.addEventListener('submit', (evt) => {
  evt.preventDefault();

  const data = new FormData(todoForm);

  service.saveTodo(
    data.get('todo-id'),
    data.get('title'),
    data.get('dueDate'),
    data.get('priority'),
    data.get('projectId'),
    data.get('todo-description'),
  );

  populateProjectList();
  addTodoModal.close();

  refreshDisplay();
});

refreshDisplay = () => {
  populateProjectList();
  contentHeader.textContent = 'Home';
  const todos = service.findAllTodos();
  populateTodos(todos);
}

refreshDisplay();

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

