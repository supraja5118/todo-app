async function fetchTodos() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  const data = await res.json();
  return data.slice(0, 20);
}

function saveTodosToLocalStorage(todos) {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function getTodosFromLocalStorage() {
  return JSON.parse(localStorage.getItem("todos")) || [];
}

function deleteTodo(id) {
  const todos = getTodosFromLocalStorage();
  const updated = todos.filter(t => t.id !== id);
  saveTodosToLocalStorage(updated);
  renderTodos();
}

function renderTodos() {
  const container = document.getElementById("todo-container");
  container.innerHTML = "";
  const todos = getTodosFromLocalStorage();
  todos.forEach(todo => {
    const div = document.createElement("div");
    div.className = "todo";
    div.innerHTML = `
      <div>
        <h3>${todo.title}</h3>
        <p class="${todo.completed ? 'completed' : 'pending'}">${todo.completed ? "Completed" : "Pending"}</p>
      </div>
      <button data-id="${todo.id}">Delete</button>
    `;

    div.querySelector("button").addEventListener("click", () => deleteTodo(todo.id));
    container.appendChild(div);
  });
}

async function initializeTodos() {
  const todos = await fetchTodos();
  saveTodosToLocalStorage(todos);
  renderTodos();
}
document.getElementById("fetch-save-btn").addEventListener("click", initializeTodos);
renderTodos();
