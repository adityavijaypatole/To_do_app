import "./styles.css";
import { ProjectManager } from "./projectManager.js";
import { renderApp, bindEvents } from "./ui.js";

const app = new ProjectManager();
window.app = app; // temporary shortcut for console testing
renderApp(app);
bindEvents(app);