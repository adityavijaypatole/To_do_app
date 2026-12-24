// for the purpose of defining the project class like 'Academic', 'Hobbies', 'General' Etc. which can be 
// used to add different classes in the project
class Project {
        constructor(title, description="Basic Project"){
                this.id = crypto.randomUUID();
                this.title = title;
                this.description = description;
                this.todos = [];
        }

        addTodo(todo) {
                this.todos.push(todo);
        }

        removeTodo(todoId) {
                this.todos = this.todos.filter((item)=> (item.id) !== todoId);
        }

        getTodo(todoId) {
                return this.todos.find((item)=> (item.id) === todoId);
        }

        getTodos() {
                return [...this.todos];
        }
}

export {Project};
// doubt? : do i have to add other layer above project class like users to keep track of projects inside
//  it as i am doing the trackign and control of todos class in the project class so i mean .