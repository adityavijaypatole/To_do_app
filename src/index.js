import "./styles.css";
import { ProjectManager } from "./projectManager.js";
import { renderApp } from "./ui.js";

const app = new ProjectManager();
window.app = app; // temporary shortcut for console testing
renderApp(app);