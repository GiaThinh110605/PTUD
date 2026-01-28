const API = "http://127.0.0.1:8000";
let token = "";

function toggleTheme() {
    const body = document.getElementById("body");
    body.className = body.className === "bright" ? "dark" : "bright";
}

// ===== LOGIN =====
async function login() {
    const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: username.value,
            password: password.value
        })
    });

    const data = await res.json();
    token = data.access_token;
    loadTodos();
}

async function register() {
    await fetch(`${API}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: username.value,
            password: password.value
        })
    });
    alert("Registered!");
}

// ===== TODOS =====
async function loadTodos() {
    const res = await fetch(`${API}/todos`, {
        headers: { Authorization: `Bearer ${token}` }
    });
    const todos = await res.json();

    todoList.innerHTML = "";
    todos.forEach(t => {
        const li = document.createElement("li");
        li.className = "todo-item";
        li.innerHTML = `
      ${t.text}
      <button onclick="deleteTodo(${t.id})">🗑</button>
    `;
        todoList.appendChild(li);
    });
}

async function addTodo() {
    await fetch(`${API}/todos`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ text: todoInput.value })
    });
    todoInput.value = "";
    loadTodos();
}

async function deleteTodo(id) {
    await fetch(`${API}/todos/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
    });
    loadTodos();
}
