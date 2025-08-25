// DOM SELECTION - DOCUMENT OBJECT MODEL

// document.write("<h1>Hello World</h1>"); this is depricated

// I ra run lang tong javascript pag loaded na yung lahat ng html
document.addEventListener("DOMContentLoaded", () => {
  // kunin yung element sa html (old way)
  // const rootDiv = document.getElementById("root");
  // const testSpan = document.getElementsByClassName("test-span");

  // MODERN WAY sa pagkuha ng elemnt sa html
  const rootDiv = document.querySelector("#root");
  const testSpan = document.querySelector(".test-span");
  const todoMainUL = document.querySelector("#todo-main");
  const addToDoButton = document.querySelector("#add-todo");
  const todoInput = document.querySelector("#todo-input");
  const deleteTodo = document.querySelector("#delete-todo");

  // function createtodoItems
  const createToDoItem = (todo) =>{
    return `<li style ="background: green;">${todo}</li>`; // returns an li
  }

  // function addtodoItems
  const addToDoItem = () =>{
     const currentTodos = todoMainUL.innerHTML;
     const todoItem = todoInput.value; // get user input 
     todoMainUL.innerHTML = currentTodos + createToDoItem(todoItem ); //adds the inputted value on new li that is function of createtodoitem
     todoInput.value = ""; // to clear input everytime enters or submit
    }

  // function event listener to click button
  addToDoButton.addEventListener("click" ,()=>{
    setTimeout(addToDoItem , 1000)
  });


  // Function Delete 
  const deletefun = () => {
   const lastItem = todoMainUL.lastElementChild;
   if (lastItem) {
    todoMainUL.removeChild(lastItem);
  }
  }

  // delete eventlistener so button is clikable
  deleteTodo.addEventListener("click" , deletefun);


});
