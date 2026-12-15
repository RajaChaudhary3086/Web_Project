const input = document.getElementById("in");
const button = document.getElementById("btn");
const unorderedElement = document.getElementById("listing");

function addTask() {

    if (input.value.trim() === "") {
        alert("please enter a task !");
        return;
    }


    let task = document.createElement("li");
    let btn1 = document.createElement("button");
    let btn2 = document.createElement("button");


    task.textContent = input.value;
      btn2.textContent="Completed";
      btn1.textContent = "Delete";
    task.append(btn2);
    task.append(btn1);
    
   btn2.addEventListener("click",()=>{
    task.classList.toggle("completed");
    updateCounter();
})
    unorderedElement.appendChild(task);
    updateCounter();
    btn1.addEventListener("click", () => {
        task.remove();
        updateCounter();
    });


    input.value = "";
}

button.addEventListener("click", addTask);


//Enter key
input.addEventListener("keydown", (event) => {

    if (event.key == "Enter") {
        addTask();
    }

});


const total=document.getElementById("total");
const completed=document.getElementById("completed")
const pending=document.getElementById("pending");

function updateCounter(){
    let totalTasks=unorderedElement.children.length;
    let completedTasks=unorderedElement.querySelectorAll(" .completed").length

    let pendingTasks=totalTasks-completedTasks;

    total.textContent=`Total Tasks : ${totalTasks}`;
    total.textContent=`Completed : ${completedTasks}`;
    pending.textContent=`Pending : ${pendingTasks}`;

}