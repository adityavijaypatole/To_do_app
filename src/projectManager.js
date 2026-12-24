import {Project} from "./project.js";
import {Todo} from "./todos.js";

class ProjectManager{
        constructor(){
                this.projects = [];     //
                this.activeProjectId = null;

                const defaultProject = this.createProject("General", "Default Project");
                this.activeProjectId = defaultProject.id;
        }

        createProject (title, description) {
                const project = new Project(title, description);
                this.projects.push(project);
                return project;
        }

        deleteProject (projectId) {
                this.projects = this.projects.filter((item)=> (item.id) !== projectId);

                if (projectId === this.activeProjectId){
                        this.activeProjectId = this.projects[0]?.id?? null;             // try understanding this later.
                }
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
                return true;
        }
        // for the updateTodo and Priority i dont feel that any usefull but i guess we should make a working projects then we can refine it so 
}

export {ProjectManager};