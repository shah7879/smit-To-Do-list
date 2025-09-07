function addTask(){
    const newTask = document.createElement('li');
    const taskList = document.getElementById('taskList');
    taskList.appendChild(newTask)
    newTask.textContent = document.getElementById('inputTask').value;
    document.getElementById('inputTask').value = "";
    deleteTask(newTask)
    editTask(newTask)

}
function deleteTask(newTask){
    const deletBtn = document.createElement('button')
    deletBtn.textContent = "Delet"
    newTask.appendChild(deletBtn)
    deletBtn.onclick = function(){
        newTask.remove()
    }
}

