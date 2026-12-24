// for the purpose of definging todos class which will add different todos in any of the project.

class Todo{
        constructor(title, description, dueDate, priority="normal"){
                this.id = crypto.randomUUID();
                this.title = title;
                this.description = description;
                this.dueDate = dueDate;
                this.priority = priority;
                this.completed = false;
                this.tasks = []; //{id, text, done};
                this.notes = ""
        }

        toggleComplete(){
                this.completed = !this.completed;
        }

        addTask(taskName) {
                this.tasks.push({
                        id:crypto.randomUUID(),
                        text:taskName,
                        done:false,
                })
        }

        toggleTask(taskId) {
                const task = this.tasks.find((item)=>(item.id) === taskId);
                if (task){
                        task.done = !task.done;
                }
        }

        removeTask(taskId){
                this.tasks = this.tasks.filter((item)=> (item.id) !== taskId);
        }

        addNote(note){
                this.notes = note;
        }
}

export {Todo};