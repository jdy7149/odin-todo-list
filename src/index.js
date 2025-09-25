import './styles/reset.css';
import './styles/styles.css';

import service from "./scripts/service";
import displayController from './scripts/displayController';
import Project from "./scripts/Project";
import Todo from "./scripts/Todo";
import Priority from "./scripts/Priority";
import ProjectCategory from "./scripts/ProjectCategory";

if (process.env.NODE_ENV === "development") {
  window.service = service; 
  window.Project = Project;
  window.Todo = Todo;
  window.Priority = Priority;
  window.ProjectCategory = ProjectCategory;
}

displayController.populateProjectList();

