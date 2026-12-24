import "./styles.css";
import {ProjectManager} from "./projectManager.js";
import {Todo} from "./todos.js";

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