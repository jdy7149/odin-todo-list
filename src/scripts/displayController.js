import editIcon from '../icons/square-edit-outline.svg';
import deleteIcon from '../icons/delete.svg';

import service from "./service";
import Priority from "./Priority";

import { format } from 'date-fns';
import ProjectCategory from './ProjectCategory';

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

  if (todo.priority === Priority.HIGH) {
    todoDiv.classList.add('priority-high');
  } else if (todo.priority === Priority.MEDIUM) {
    todoDiv.classList.add('priority-medium');
  } else {
    todoDiv.classList.add('priority-low');
  }
  
  todoDiv.addEventListener('click', () => openTodoDetail(todo.id));

  const cb = document.createElement('input');
  cb.type = 'checkbox';
  cb.name = 'isCompleted';
  
  if (todo.isCompleted) {
      cb.checked = true;
      todoDiv.classList.add('completed');
  }

  cb.addEventListener('click', (evt) => {
    evt.stopPropagation();
    service.toggleCompleteById(todo.id);

    refreshDisplay();
  });

  const detailDiv = document.createElement('div');
  detailDiv.classList.add('todo-detail');

  const titlePara = document.createElement('p');
  titlePara.classList.add('title');
  titlePara.textContent = todo.title;
  titlePara.addEventListener('click', () => {
    openTodoDetail(todo.id);
  });

  const dueDatePara = document.createElement('p');
  dueDatePara.classList.add('duedate');
  dueDatePara.textContent = format(todo.dueDate, 'MMM dd, yyyy');

  const descriptionPara = document.createElement('p');
  descriptionPara.classList.add('description');
  descriptionPara.textContent = todo.description;

  const actions = document.createElement('div');
  actions.classList.add('actions');

  const deleteBtn = document.createElement('button');

  const deleteImg = document.createElement('img');
  deleteImg.src = deleteIcon;
  deleteImg.alt = 'Delete';
  deleteImg.width = 25;
  deleteImg.height = 25;

  deleteBtn.addEventListener('click', (evt) => {
    evt.stopPropagation();

    if (window.confirm('Are you sure to delete this task?')) {
      service.deleteTodoById(todo.id);
      refreshDisplay();
    }
  });

  deleteBtn.appendChild(deleteImg);
  actions.append(deleteBtn);
  detailDiv.append(titlePara, dueDatePara, descriptionPara);
  todoDiv.append(cb, detailDiv, actions);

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

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = project.name;

  btn.addEventListener('click', () => {
    refreshDisplay = () => {
      populateProjectList();

      contentHeader.textContent = project.name;
      const todos = service.findTodosByProjectId(project.id);
      populateTodos(todos);
    };

    refreshDisplay();
  });

  li.appendChild(btn);

  if (project.id !== ProjectCategory.DEFAULT) {
    const actions = document.createElement('div');
    actions.classList.add('actions');
  
    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.classList.add('edit');
  
    const editImg = document.createElement('img');
    editImg.src = editIcon;
    editImg.alt = 'Edit';
    editImg.width = 25;
    editImg.height = 25;
  
    editBtn.addEventListener('click', (evt) => {
      evt.stopPropagation();
      openProjectDetail(project.id);
      refreshDisplay();
    });
  
    editBtn.appendChild(editImg);
  
    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.classList.add('delete');
  
    const deleteImg = document.createElement('img');
    deleteImg.src = deleteIcon;
    deleteImg.alt = 'Delete';
    deleteImg.width = 25;
    deleteImg.height = 25;
  
    deleteBtn.addEventListener('click', (evt) => {
      evt.stopPropagation();
      
      if (!window.confirm('Are you sure to delete this project? All tasks in it would also be deleted.')) {
        return;
      }
      
      service.deleteProjectById(project.id);
  
      if (contentHeader.textContent === project.name) {
        refreshDisplay = () => {
          populateProjectList();
  
          contentHeader.textContent = 'Home';
          const todos = service.findAllTodos();
          populateTodos(todos);
        }
      }
  
      refreshDisplay();
    });
  
    deleteBtn.appendChild(deleteImg);
  

  
    actions.append(editBtn, deleteBtn);
    li.appendChild(actions);
  }

  return li;
};

const populateProjectList = () => {
  const projects = service.findAllProjects();

  const projectListItems = projects.map(generateProjectListItem);

  projectList.replaceChildren(...projectListItems);
};

// Events
document.querySelectorAll('.tasks ul button').forEach((btn) => btn.addEventListener('click', () => {
  refreshDisplay = () => {
    populateProjectList();
    contentHeader.textContent = btn.textContent;
    const todos = service[btn.id]();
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
  contentHeader.textContent = data.get('name');
  populateProjectList();
});

// Todo modal
document.querySelector('#addTask').addEventListener('click', () => {
  populateTodoDropdown();
  addTodoModal.querySelector('#dueDate').value = format(new Date(), 'yyyy-MM-dd');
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
    modal.querySelectorAll('input[type="hidden"]').forEach((hiddenInput) => {
      hiddenInput.value = '';
    });
    
    if (evt.target.id === 'addTodoModal') {
      addTodoModal.querySelector('#priority').replaceChildren();
      addTodoModal.querySelector('#projectId').replaceChildren();
    }
  });
});


const init = () => {
  refreshDisplay = () => {
    populateProjectList();
    contentHeader.textContent = 'Home';
    const todos = service.findAllTodos();
    populateTodos(todos);
  }
  
  refreshDisplay();
};

export default Object.freeze({
  init,
});

