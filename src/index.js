import "./styles.css";
import {ProjectManager} from "./projectManager.js";
import {Todo} from "./todos.js";
import {saveState, loadState} from "./storage.js";

const app = new ProjectManager();

const Academic = app.createProject("Academic", "this is for keeping record of my Academics");
const Exams = app.createProject("Exams", "this keeps the track of my exams like CDS, UPSC, GATE");
const Hobbies = app.createProject("Hobbies", "this keeps the track of my hobbies like reading, writign, goone");

console.log(app.getProject(Academic.id));
console.log(app.getProjects());

console.log(app.getActiveProject());
app.setActiveProject(Exams.id);
console.log(app.getActiveProject());

app.deleteProject(Exams.id);
console.log(app.getProjects());
console.log(app.getActiveProject());

// below is the testing for the todos there is no link between the todo and project for now it will be established later with DOM i guess 
const todo1 = new Todo("Finish chapter 3", "Read and summarize", "2026-12-26", "high");
todo1.addTask("Read section 3.1");
todo1.addTask("Write summary notes");
todo1.addNote("Focus on diagrams");

app.getActiveProject().addTodo(todo1);
console.log("Active project:", app.getActiveProject());

todo1.toggleTask(todo1.tasks[0].id);
todo1.toggleComplete();
console.log("Updated todo:", todo1);

const newTodo = app.createTodo("click","i love to read a lot","2026-12-26", "high");
app.addTodoToProject(Academic.id, newTodo);
console.log("Before toggle:", newTodo.completed);
app.toggleTodo(Academic.id, newTodo.id);
console.log("After toggle:", newTodo.completed);

// new testing of delete adjust and move todos
const extraTodo = app.createTodo("Extra task", "Keep me", "2026-12-27", "low");
app.addTodoToProject(Academic.id, extraTodo);

// 1. Update single field + clear another field
app.updateTodo(Academic.id, newTodo.id, { priority: "low", description: "" });
console.log("After update:", Academic.getTodo(newTodo.id));

// 2. Move newTodo from Academic -> Hobbies (same ID preserved)
app.moveTodo(Academic.id, Hobbies.id, newTodo.id);
console.log("Academic after move (expect 1):", Academic.getTodos());
console.log("Hobbies after move (expect 1):", Hobbies.getTodos());

// 3. Delete extraTodo from Academic (should leave 0, and Hobbies still intact)
app.deleteTodo(Academic.id, extraTodo.id);
console.log("Academic after delete (expect 0):", Academic.getTodos());
console.log("Hobbies unchanged (expect 1):", Hobbies.getTodos());

const saved = saveState(app.getProjects(), app.activeProjectId);
console.log("Saved to LocalStorage:", saved);

// try understading the below code for local storage 

const loaded = loadState();
console.log("Loaded state:", loaded);

const projectWithTodo = loaded?.projects.find((p) => p.getTodos().length > 0);
if (projectWithTodo) {
  const loadedTodo = projectWithTodo.getTodos()[0];
  console.log("Is real Todo?", loadedTodo instanceof Todo);
  console.log("Before toggle:", loadedTodo.completed);
  loadedTodo.toggleComplete();
  console.log("After toggle:", loadedTodo.completed);
}