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
                const dueDate = document.createElement("span");
                const priority = document.createElement("span");
                const tasksList = document.createElement("ul");

                const completed = document.createElement("button");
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

                dueDate.classList.add("due-date");
                priority.classList.add("priority-badge", `priority-${todo.priority}`);
                tasksList.classList.add("task-list");

                for (const task of todo.tasks) {
                        const li = document.createElement("li");
                        li.dataset.taskId = task.id;
                        if (task.done) li.classList.add("done");

                        const checkbox = document.createElement("input");
                        checkbox.type = "checkbox";
                        checkbox.classList.add("toggle-task-btn");
                        checkbox.checked = Boolean(task.done);

                        const taskText = document.createElement("span");
                        taskText.textContent = task.text;

                        const deleteTaskBtn = document.createElement("button");
                        deleteTaskBtn.type = "button";
                        deleteTaskBtn.classList.add("delete-task-btn");
                        deleteTaskBtn.textContent = "X";

                        li.appendChild(checkbox);
                        li.appendChild(taskText);
                        li.appendChild(deleteTaskBtn);
                        tasksList.appendChild(li);
                }

                const addTaskForm = document.createElement("form");
                addTaskForm.classList.add("add-task-form");

                const taskInput = document.createElement("input");
                taskInput.type = "text";
                taskInput.classList.add("task-input");
                taskInput.placeholder = "Add subtask...";
                taskInput.required = true;

                const addTaskBtn = document.createElement("button");
                addTaskBtn.type = "submit";
                addTaskBtn.textContent = "+ Add";

                addTaskForm.appendChild(taskInput);
                addTaskForm.appendChild(addTaskBtn);

                const notesInput = document.createElement("textarea");
                notesInput.classList.add("todo-notes-input");
                notesInput.placeholder = "Notes...";
                notesInput.rows = 2;
                notesInput.value = todo.notes;

                const moveSelect = document.createElement("select");
                moveSelect.classList.add("move-todo-select");
                moveSelect.setAttribute("aria-label", "Move todo to project");

                for (const project of app.getProjects()) {
                        const option = document.createElement("option");
                        option.value = project.id;
                        option.textContent = project.title;
                        if (project.id === app.activeProjectId) {
                                option.selected = true;
                        }
                        moveSelect.appendChild(option);
                }

                const actionsDiv = document.createElement("div");
                actionsDiv.classList.add("todo-actions");
                actionsDiv.appendChild(moveSelect);
                actionsDiv.appendChild(editTodoBtn);
                actionsDiv.appendChild(deleteTodoBtn);

                mainDiv.appendChild(title);
                mainDiv.appendChild(description);
                mainDiv.appendChild(metaDiv);
                mainDiv.appendChild(tasksList);
                mainDiv.appendChild(addTaskForm);
                mainDiv.appendChild(notesInput);
                mainDiv.appendChild(actionsDiv);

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
                } else if (event.target.closest(".toggle-task-btn")) {
                        const taskItem = event.target.closest("li");
                        if (!taskItem) return;

                        app.toggleTaskInTodo(projectId, todoId, taskItem.dataset.taskId);
                        renderApp(app);
                        return;
                } else if (event.target.closest(".delete-task-btn")) {
                        const taskItem = event.target.closest("li");
                        if (!taskItem) return;

                        app.deleteTaskInTodo(projectId, todoId, taskItem.dataset.taskId);
                        renderApp(app);
                        return;
                }
        });

        todoList.addEventListener("submit", (event)=>{
                const form = event.target.closest(".add-task-form");
                if (!form) return;
                event.preventDefault();

                const todoCard = form.closest(".todo-card");
                if (!todoCard) return;

                const input = form.querySelector(".task-input");
                const text = input.value.trim();
                if(!text) return;

                app.addTaskToTodo(app.activeProjectId, todoCard.dataset.id, text);
                renderApp(app);
        });    

        todoList.addEventListener("change", (event)=>{
                const select = event.target.closest(".move-todo-select");
                if (!select) return;

                const todoCard = select.closest(".todo-card");
                if (!todoCard) return;

                const oldProjectId = app.activeProjectId;
                const newProjectId = select.value;
                if(oldProjectId === newProjectId) return;

                app.moveTodo(oldProjectId, newProjectId, todoCard.dataset.id);
                renderApp(app);
        });

        todoList.addEventListener("input", (event)=>{
                const notesInput = event.target.closest(".todo-notes-input");
                if (!notesInput) return ;

                const todoCard = notesInput.closest(".todo-card");
                if (!todoCard) return ;

                app.updateTodo(app.activeProjectId, todoCard.dataset.id, {notes: notesInput.value});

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