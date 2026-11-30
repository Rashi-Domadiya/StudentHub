const txtinput=document.getElementById("txtinput");
const button=document.getElementById("addbutton");
const tasklist=document.getElementById("txtinput");
const taskcount=document.getElementById("taskcount");
function updatetaskcount(){
const task=tasklist.querySelectorAll("li");
const remainingtask=tasklist.querySelectorAll("li:not(completed)");
taskcount.textContent="Remaining Task:"+remainingtask.length;
}

function addtask(){
const tasktext = txtinput.value.trim();
if(tasktext===""){
alert("please enter a task");
return;
}
const li=document.createElement("li");
const span = document.createElement("span");
span.textContent=tasktext;

const deleteButton = document.createElement("button");
deleteButton.textContent="Delete";

li.appendChild(span);
li.appendChild(deleteButton);



txtinput.value="";

updatetaskcount();
}
button.addEventListener("click",addtask);

tasklist.addEventListener("click",function(event){
if (event.target.tagName ==="BUTTON"){
event.target.parentElement.remove();
}else if(event.target.tagName ==="SPAN"){
event.target.parentElement.classList.toggle("completed");
}
updatetaskcount();
});
// taskInput.addEventListener("keypress",function(event)){
//     if (event.target.tagname==="button"){
//         event.target.parentElement.remove();
//     }
//     else if(event.target.tagname==="span"){
//         event.target.parentElement.classlist.toggle("completed");
//     }
//     updateTaskcount();
//     }

