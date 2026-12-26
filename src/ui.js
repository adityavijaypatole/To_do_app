function renderProject(app){
        const projectList = document.querySelector("#project-list");
        projectList.replaceChildren() ; //can also use : projectList.innerHTML = "";

        for (const project of app.getProjects()){
                const li = document.createElement("li");
                li.dataset.id = project.id
                const titleSpan = document.createElement("span");
                titleSpan.textContent = project.title;

                const deleteBtn = document.createElement("button");
                deleteBtn.type = "button";
                deleteBtn.textContent = "x";
                deleteBtn.classList.add("delete-project-btn");

                li.appendChild(titleSpan);
                li.appendChild(deleteBtn);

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
                const tasksList = document.createElement("ul");
                const notes = document.createElement("p");

                const completed = document.createElement("button");      // toggle button i guess here .
                completed.type = "button";
                completed.classList.add("toggle-todo-btn");
                completed.textContent = todo.completed ? "Completed" : "Pending";

                const deleteTodoBtn = document.createElement("button");
                deleteTodoBtn.type = "button";
                deleteTodoBtn.classList.add("delete-todo-btn");
                deleteTodoBtn.textContent = "Delete";

                const editTodoBtn = document.createElement("button");
                editTodoBtn.type = "button";
                editTodoBtn.classList.add("edit-todo-btn");
                editTodoBtn.textContent = "Edit";

                const metaDiv = document.createElement("div");
                metaDiv.classList.add("todo-meta");
                metaDiv.appendChild(dueDate);
                metaDiv.appendChild(priority);
                metaDiv.appendChild(completed);

                title.textContent = todo.title;
                description.textContent = todo.description;
                dueDate.textContent = todo.dueDate;
                priority.textContent = todo.priority;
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
                mainDiv.appendChild(metaDiv);
                mainDiv.appendChild(tasksList);
                mainDiv.appendChild(notes);
                mainDiv.appendChild(deleteTodoBtn);
                mainDiv.appendChild(editTodoBtn);

                todoList.appendChild(mainDiv);
        }
}        

function renderApp(app) {
        renderProject(app);
        renderTodos(app);
}

function bindEvents(app) {
        const projectList = document.querySelector("#project-list");

        projectList.addEventListener("click",(event)=>{
                const projectItem = event.target.closest("li");
                if (!projectItem) return;

                const projectId = projectItem.dataset.id;

                if (event.target.closest(".delete-project-btn")){
                        app.deleteProject(projectId);
                        renderApp(app);
                        return;
                }

                app.setActiveProject(projectId);
                renderApp(app);
        });

        const todoList = document.querySelector("#todo-list");
        const todoDialogHeading = document.querySelector("#todo-dialog-heading");
        const todoSubmitBtn = document.querySelector("#todo-submit-btn");
        let editingTodoId = null;

        todoList.addEventListener("click",(event)=>{
                const todoCard = event.target.closest(".todo-card");
                if (!todoCard) return ;

                const todoId = todoCard.dataset.id;
                const projectId = app.activeProjectId;

                if (event.target.closest(".toggle-todo-btn")){
                        app.toggleTodo(projectId,todoId);
                        renderApp(app);
                        return;
                } else if (event.target.closest(".delete-todo-btn")){
                        app.deleteTodo(projectId,todoId);
                        renderApp(app);
                        return;
                } else if (event.target.closest(".edit-todo-btn")){
                        const project = app.getProject(projectId);
                        const todo = project?.getTodo(todoId);
                        if (!todo) return ;

                        editingTodoId = todoId;
                        todoDialogHeading.textContent = "Edit Todo";
                        todoSubmitBtn.textContent = "Save changes";

                        document.querySelector("#todo-title").value = todo.title;
                        document.querySelector("#todo-description").value = todo.description;
                        document.querySelector("#todo-due-date").value = todo.dueDate;
                        document.querySelector("#todo-priority").value = todo.priority;

                        todoDialog.showModal();
                        return;
                }
        });

        const newProjectBtn = document.querySelector("#new-project-btn");
        const projectDialog = document.querySelector("#project-dialog");
        const projectForm = document.querySelector("#project-form");
        const cancelProjectBtn = document.querySelector("#cancel-project-btn");

        newProjectBtn.addEventListener("click", ()=>{
                projectForm.reset();
                projectDialog.showModal();      // for what ?
        });

        cancelProjectBtn.addEventListener("click", ()=>{
                projectDialog.close();
        });

        projectForm.addEventListener("submit", (event)=>{
                event.preventDefault();         // for what ?

                const title = document.querySelector("#project-title").value.trim();
                const description = document.querySelector("#project-description").value.trim();
                if (!title) return;

                const newProject = app.createProject(title, description);
                app.setActiveProject(newProject.id);
                projectDialog.close();
                renderApp(app);
        });

        // below is my code for dialog of todo additon or something
        const newTodoBtn = document.querySelector("#new-todo-btn");
        const todoDialog = document.querySelector("#todo-dialog");
        const todoForm = document.querySelector("#todo-form");
        const cancelTodoBtn = document.querySelector("#cancel-todo-btn");
        
        newTodoBtn.addEventListener("click",()=>{
                if(!app.getProject(app.activeProjectId)) return ;
                editingTodoId = null;
                todoDialogHeading.textContent = "New Todo";
                todoSubmitBtn.textContent = "Create Todo";
                todoForm.reset();
                todoDialog.showModal();
        });
        
        cancelTodoBtn.addEventListener("click",()=>{
                todoDialog.close();
        });

        todoForm.addEventListener("submit",(event)=>{
                event.preventDefault();

                const title = document.querySelector("#todo-title").value.trim();
                const description = document.querySelector("#todo-description").value.trim();
                const dueDate = document.querySelector("#todo-due-date").value;
                const priority = document.querySelector("#todo-priority").value;
                const activeProjectId = app.activeProjectId;

                if (!title) return;

                if (editingTodoId){
                        app.updateTodo(activeProjectId, editingTodoId, {title, description, dueDate, priority});
                }else {
                        const newTodo = app.createTodo(title,description,dueDate,priority);
                        app.addTodoToProject(activeProjectId,newTodo);
                }

                todoDialog.close();
                renderApp(app);
        });

        todoDialog.addEventListener("close", ()=>{
                editingTodoId = null;
        });
}

export {renderApp, bindEvents};