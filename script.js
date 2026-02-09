let todos = [
    { id: 1, title: "First todo" },
    { id: 2, title: "second todo" },
];

function addTodo(event) {
    event.preventDefault();
    let input = document.getElementById("todo-input");
    let InputValue = input.value;
    if (InputValue === "") {
        return;
    }
        todos.push({ id: todos.length + 1, title: InputValue });
        input.value = "";
        showTodos();
        
    }


function showTodos() {
    let todoList = document.getElementById("todo-list");
    todoList.innerHTML = "";
    for (let i=0; i < todos.length; i++) {
    todoList.innerHTML += `<li>${todos[i].title}</li>`;
}

}

showTodos();

    