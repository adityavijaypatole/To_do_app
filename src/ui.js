function renderProject(app){
        const projectList = document.querySelector("#project-list");
        projectList.replaceChildren() ; //can also use : projectList.innerHTML = "";

        for (const project of app.getProjects()){
                const li = document.createElement("li");
                li.textContent = project.title;
                li.dataset.id = project.id;

                if (project.id === app.activeProjectId) {
                        li.classList.add("active");
                }

                projectList.appendChild(li);
        }
}

function renderTodos(app){
        const projectTitle = document.querySelector("#active-project-title");
        const projectDescription = document.querySelector("#active-project-description");
        const todoList = document.querySelector("#todo-list");

        todoList.replaceChildren();

        const activeProject = app.getProject(app.activeProjectId);
        if (!activeProject) {
                projectTitle.textContent = "No project selected!";
                projectDescription.textContent = "";
                return ;
        }

        projectTitle.textContent = activeProject.title;
        projectDescription.textContent = activeProject.description;

        const todos = activeProject.getTodos()        
        if (todos.length === 0 ){
                const note = document.createElement("h2");
                note.textContent = "No todos yet!";
                todoList.appendChild(note);
                return;

        } 
        for (const todo of todos){
                const mainDiv = document.createElement("div");
                mainDiv.classList.add("todo-card");
                mainDiv.dataset.id = todo.id;
                
                if (todo.completed){
                        mainDiv.classList.add("completed");
                }

                const title = document.createElement("h4");
                const description = document.createElement("p");
                const dueDate = document.createElement("span");      // i dont know what to use here so 
                const priority = document.createElement("span");    // should we use some select button here ?
                const completed = document.createElement("span");      // toggle button i guess here .
                const tasksList = document.createElement("ul");
                const notes = document.createElement("p");

                title.textContent = todo.title;
                description.textContent = todo.description;
                dueDate.textContent = todo.dueDate;
                priority.textContent = todo.priority;
                completed.textContent = todo.completed ? "completed" : "pending";
                notes.textContent = todo.notes;

                for (const task of todo.tasks) {
                        const li = document.createElement("li");
                        li.textContent = task.text;
                        li.dataset.id = task.id;

                        if (task.done) {
                                li.classList.add("done");
                        }

                        tasksList.appendChild(li);
                }

                mainDiv.appendChild(title);
                mainDiv.appendChild(description);
                mainDiv.appendChild(dueDate);
                mainDiv.appendChild(priority);
                mainDiv.appendChild(completed);
                mainDiv.appendChild(tasksList);
                mainDiv.appendChild(notes);

                todoList.appendChild(mainDiv);
        }
}        

function renderApp(app) {
        renderProject(app);
        renderTodos(app);
}

export {renderApp};