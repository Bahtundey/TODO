const todoInput = document.getElementById("inputTodo") as HTMLInputElement;
const addBtn = document.getElementById("addTodo") as HTMLButtonElement;
const todoList = document.getElementById("todoList") as HTMLUListElement;


type Todo = {
  text: string;
  completed: boolean;
};


let todos: Todo[] = JSON.parse(localStorage.getItem("todos") || "[]");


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
  if (!text) return;

  todos.push({ text, completed: false });
  todoInput.value = "";
  renderTodos();
});


(window as any).toggleTodo = (index: number) => {
  if (todos[index]) {
    todos[index].completed = !todos[index].completed;
  }
  renderTodos();
};


(window as any).editTodo = (index: number) => {
  const newText = todos[index] ? prompt("Edit todo", todos[index].text) : null;
  if (newText !== null && newText.trim() !== "") {
    if (todos[index]) {
      todos[index].text = newText;
    }
    renderTodos();
  }
};


(window as any).deleteTodo = (index: number) => {
  todos.splice(index, 1);
  renderTodos();
};


renderTodos();

export {};
