import {Project} from "./project.js";
import {Todo} from "./todos.js";
import {saveState,loadState} from "./storage.js";

class ProjectManager{
        constructor(){
                const saved = loadState();

                if (saved && saved.projects.length > 0){
                        this.projects = saved.projects;
                        this.activeProjectId = this.getProject(saved.activeProjectId) ? saved.activeProjectId : this.projects[0].id;
                } else {
                        this.projects = [];     //
                        this.activeProjectId = null;

                        const defaultProject = this.createProject("General", "Default Project");
                        this.activeProjectId = defaultProject.id;
                        this.save();
                }
        }

        save(){
                saveState(this.projects, this.activeProjectId);
        }

        createProject (title, description) {
                const project = new Project(title, description);
                this.projects.push(project);
                this.save();
                return project;
        }

        deleteProject (projectId) {
                this.projects = this.projects.filter((item)=> (item.id) !== projectId);

                if (projectId === this.activeProjectId){
                        this.activeProjectId = this.projects[0]?.id?? null;             // try understanding this later.
                }
                
                this.save();
        }

        getProject (projectId){
                return this.projects.find((item)=> (item.id) === projectId);       
        }

        getProjects(){
                return [...this.projects];
        }

        setActiveProject(projectId){
                if (this.getProject(projectId)){
                        this.activeProjectId = projectId;
                }
                this.save();
        }

        getActiveProject() {
                return this.getProject(this.activeProjectId);
        }
        // below are the methods added into the projectManager.js so that everything goes from it.
        createTodo(title,description, dueDate, priority){
                return new Todo(title, description, dueDate, priority);
        }

        addTodoToProject(projectId, todo){
                const project = this.getProject(projectId);
                if(!project){
                        console.warn(`Project not found :${projectId}`);
                        return false;
                }
                if (!todo instanceof Todo){
                        console.warn("Expected a todo instance, got:", todo);
                        return false;
                }
                project.addTodo(todo);
                this.save();
                return true;
        }

        toggleTodo(projectId,todoId){
                const project = this.getProject(projectId);
                if (!project){
                        console.warn(`Project not found :${projectId}`);
                        return false;
                }

                const todo = project.getTodo(todoId);
                if (!todo){
                        console.warn(`Todo not found : ${todoId}`);
                        return false;
                }

                todo.toggleComplete();
                this.save();
                return true;
        }
        // the rest of delete and update option
        deleteTodo(projectId,todoId){
                const project = this.getProject(projectId);
                if (!project) {
                        console.warn(`Project not found :${projectId}`);
                        return false;
                }

                project.removeTodo(todoId); 
                this.save();
                return true;
        }

        updateTodo(projectId,todoId, updates = {}){
                const project = this.getProject(projectId);
                if (!project) {
                        console.warn(`Project not found :${projectId}`);
                        return false;
                }

                const todo = project.getTodo(todoId);
                if (!todo){
                        console.warn(`Todo not found : ${todoId}`);
                        return false;
                }

                const allowedFields = ["title", "description", "dueDate", "priority", "notes"];
                for (const field of allowedFields){
                        if (updates[field] !== undefined){
                                todo[field] = updates[field];
                        }
                }
                this.save();
                return true;
        }

        moveTodo(oldProjectId, newProjectId, todoId){
                const oldProject = this.getProject(oldProjectId);
                if (!oldProject) {
                        console.warn(`Project not found :${oldProjectId}`);
                        return false;
                }

                const newProject = this.getProject(newProjectId);
                if (!newProject) {
                        console.warn(`Project not found :${newProjectId}`);
                        return false;
                }

                const todo = oldProject.getTodo(todoId);
                if (!todo){
                        console.warn(`Todo not found : ${todoId}`);
                        return false;
                }
                
                if (oldProjectId === newProjectId) return true;

                oldProject.removeTodo(todoId);
                newProject.addTodo(todo);
                this.save();
                return true;
        }

        addTaskToTodo(projectId,todoId,taskName){
                const project = this.getProject(projectId);
                if (!project) {
                        console.warn(`Project Not found :${projectId}`);
                        return false;
                }
                const todo = project.getTodo(todoId);
                if (!todo) {
                        console.warn(`Project Not found :${todoId}`);
                        return false;
                }

                const task = todo.addTask(taskName);
                this.save();
                return task;
        }

        toggleTaskInTodo(projectId, todoId, taskId){
                const todo = this.getProject(projectId)?.getTodo(todoId);
                if (!todo) return false;

                todo.toggleTask(taskId);
                this.save();
                return true;
        }

        deleteTaskInTodo(projectId, todoId, taskId){
                const todo = this.getProject(projectId)?.getTodo(todoId);
                if (!todo) return false;

                todo.removeTask(taskId);
                this.save();
                return true;
        }

        updateTaskInTodo(projectId, todoId, notes){
                const todo = this.getProject(projectId)?.getTodo(todoId);
                if (!todo) return false;

                this.notes = notes;
                this.save();
                return true;
        }
}

export {ProjectManager};

/* in the above project this line is redundant i think we should use some basic function for that purpose 
                const project = this.getProject(projectId);
                if (!project) {
                        console.warn(`Project not found :${projectId}`);
                        return false;
                }
*/