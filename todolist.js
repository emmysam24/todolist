taskInput = document.getElementById(`taskInput`);
addBtn = document.getElementById(`addBtn`)
taskLit = document.getElementById(`tasklist`)

function addTask(){
    let task = taskInput.value;
    if(task === ""){
        alert("please enter a task");
    } else{
        //creating div
        let liDiv = document.createElement(`div`);
        //adding div to ul
        taskList.appendChild(liDiv);
        //adding class to Div
        liDiv.className = "liDiv";
        //creating checkbox
        let checkbox = document.createElement(`input`);
        checkbox.type ="checkbox";
        //adding class to checkbox
        checkbox.className = "checkbox"
        checkbox.setAttribute("onclick","check(this)")

        //adding checkboxto Div
        liDiv.appendChild(checkbox);
    


        //creating li and delete btn div
        let liDelDiv = document.createElement(`div`)
        liDelDiv.className = "liDelDiv"
        liDiv.appendChild(liDelDiv)
        
       // creating li 
        let li = document.createElement(`li`);
        //adding task to li
        li.textContent = task;
        //adding li to div
        liDelDiv.appendChild(li);
        //changing input value to be empty
        taskInput.value = "";

        //creating delete button 
        let delBtn = document.createElement(`button`)
        delBtn.textContent ="x"
        delBtn.className
        delBtn.className = "deleteBtn"
        liDelDiv.appendChild(delBtn)

        //deleting task
        delBtn.addEventListener("click", function(){
            taskList.removeChild(liDiv)
        })
    }
}
function check(n){
    if (n.checked){
        n.nextSibling.style.textDecoration = "line-through";
    } else {
        n.nextSibling.style.textDecoration = "none"
    }
}


question ={
    
}