import {Project} from "./project.js";

class ProjectManager{
        constructor(){
                this.projects = [];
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
}

export {ProjectManager};