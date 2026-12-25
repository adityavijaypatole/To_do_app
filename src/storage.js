import { Project } from "./project.js";
import { Todo } from "./todos.js";

const STORAGE_KEY = "todo_app_v1";

function saveState(projects, activeProjectId) {
        try {
                const data = {
                        projects:projects,
                        activeProjectId:activeProjectId,
                };

                const jsonString = JSON.stringify(data);

                localStorage.setItem(STORAGE_KEY, jsonString);

                return true;

        } catch (error) {
                console.error("Failed to save state:", error);
                return false;
        }
}

function loadState() {
        try {
                const jsonString = localStorage.getItem(STORAGE_KEY);
                console.log("1. raw string:", jsonString);
                if (!jsonString){
                        return null;
                }

                const parsed = JSON.parse(jsonString);
                console.log("2. parsed:", parsed);
                if (!parsed || !Array.isArray(parsed.projects)){
                        return null;
                }

                const projects = parsed.projects.map((rawProject) => {
                        const project = new Project(rawProject.title, rawProject.description);
                        project.id = rawProject.id;

                        for (const rawTodo of rawProject.todos ?? []) {
                                const todo = new Todo(
                                        rawTodo.title,
                                        rawTodo.description,
                                        rawTodo.dueDate,
                                        rawTodo.priority
                                );
                                todo.id = rawTodo.id;
                                todo.completed = Boolean(rawTodo.completed);
                                todo.tasks = rawTodo.tasks ?? [];       // understand this code 
                                todo.notes = rawTodo.notes ?? "";       // same

                                project.addTodo(todo);
                        }

                        return project;
                });

                return {
                        projects: projects,
                        activeProjectId: parsed.activeProjectId ?? null,
                };
        } catch (error) {
                console.error("Failed to load state:", error);
                return null;
        }
}

export {saveState, loadState};