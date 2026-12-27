import "./styles.css";
import { ProjectManager } from "./projectManager.js";
import { renderApp, bindEvents } from "./ui.js";

const app = new ProjectManager();
renderApp(app);
bindEvents(app);