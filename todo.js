const inputBox=document.getElementById("inputBox");
const addBtn=document.getElementById("addBtn");
const todolist=document.getElementById("todolist");

let editYodo = null;

//Function to add todo
const addTodo =()=>{
   const inputText=inputBox.value.trim();
   if(inputText.length<= 0){
    alert("you must write something in your todo");
    return false;
   }

   if(addBtn.value==="Edit"){
    editTodo.target.previousElementSibling.innerHTML=inputText;
    addBtn.value="Add";
    inputBox.value="";
   }


else{
//Creting p tag
   const li= document.createElement("li");
    const p= document.createElement("p");
    p.innerHTML=inputText;
    li.appendChild(p);

    //Creating edit Btn
    const EditBtn=document.createElement("button");
    EditBtn.innerText='Edit';

    //css me style krne ke liye class ;
    EditBtn.classList.add("btn","EditBtn");
    li.appendChild(EditBtn);

    //Creating delete Btn
    const deleteBtn=document.createElement("button");
    deleteBtn.innerText="Remove";

    //css me style krne ke liye class ;
    deleteBtn.classList.add("btn","deleteBtn");
    li.appendChild(deleteBtn);

//add krne ke baad text empty ho jaye;
    todolist.appendChild(li);
    inputBox.value="";
    saveLocalTodos(inputText);
}
}
//function to update : (Edit/Delete) todo;
const updateTodo=(e)=>{
    if(e.target.innerHTML==="Remove"){
        todolist.removeChild(e.target.parentElement);
    }
    if(e.target.innerHTML==='Edit'){
        inputBox.value=e.target.previousElementSibling.innerHTML;
        inputBox.focus();
        addBtn.value='Edit';
        editTodo=e;
    }

}
// const saveLocalTodos=(todo) =>{
//     let todos= [];
//     console.log( )
//     todos=JSON.parse(localStorage.getItem("todos"));
//     todos.push(todo);
//     localStorage.setItem("todos",JSON.stringify(todos));
//     //console.log(todos)


addBtn.addEventListener("click" ,addTodo);
todolist.addEventListener('click' ,updateTodo);