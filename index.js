const todoInput = document.getElementById("inputTodo");
const addBtn = document.getElementById("addTodo");
const todoList = document.getElementById("todoList");

let todos = JSON.parse(localStorage.getItem("todos") || "[]");


function renderTodos() {
    todoList.innerHTML = "";
    todos.forEach((todo, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
  <input 
    type="checkbox" 
    ${todo.completed ? "checked" : ""}
    onchange="toggleTodo(${index})"
  />

  <span class="todo-text ${todo.completed ? "completed" : ""}">
    ${todo.text}
  </span>

  <div class="todo-actions">
    <button onclick="editTodo(${index})">Edit</button>
    <button onclick="deleteTodo(${index})">Delete</button>
  </div>
`;
        todoList.appendChild(li);
    });
    localStorage.setItem("todos", JSON.stringify(todos));
}
addBtn.addEventListener("click", () => {
    const text = todoInput.value.trim();
    if (!text)
        return;
    todos.push({ text, completed: false });
    todoInput.value = "";
    renderTodos();
});


window.toggleTodo = (index) => {
    if (todos[index]) {
        todos[index].completed = !todos[index].completed;
    }
    renderTodos();
};


window.editTodo = (index) => {
    const newText = todos[index] ? prompt("Edit todo", todos[index].text) : null;
    if (newText !== null && newText.trim() !== "") {
        if (todos[index]) {
            todos[index].text = newText;
        }
        renderTodos();
    }
};


window.deleteTodo = (index) => {
    todos.splice(index, 1);
    renderTodos();
};
renderTodos();
export {};
