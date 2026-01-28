const API = "http://localhost:3000";

let currentUserId = null;

// ===== LOAD USERS =====
async function loadUsers() {
    const res = await fetch(`${API}/users`);
    const users = await res.json();

    const select = document.getElementById("userSelect");
    select.innerHTML = "";

    users.forEach(u => {
        const opt = document.createElement("option");
        opt.value = u.id;
        opt.textContent = u.username;
        select.appendChild(opt);
    });

    if (users.length > 0) {
        currentUserId = users[0].id;
        loadTodos();
    }

    select.onchange = () => {
        currentUserId = select.value;
        loadTodos();
    };
}


// ===== ADD USER =====
async function addUser() {
    const name = document.getElementById("newUserInput").value;
    if (!name) return;

    await fetch(`${API}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: name })
    });

    document.getElementById("newUserInput").value = "";
    loadUsers();
}


// ===== LOAD TODOS =====
async function loadTodos() {
    if (!currentUserId) return;

    const res = await fetch(`${API}/todos/${currentUserId}`);
    const todos = await res.json();

    const ul = document.getElementById("todoList");
    ul.innerHTML = "";

    todos.forEach(todo => {
        const li = document.createElement("li");
        li.className = "todo-item";

        const span = document.createElement("span");
        span.textContent = todo.text;

        const actions = document.createElement("div");
        actions.className = "todo-actions";

        // ✏️ EDIT
        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️";
        editBtn.onclick = () => editTodo(todo.id, todo.text);

        // 🗑 DELETE
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑";
        deleteBtn.onclick = () => deleteTodo(todo.id);

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(actions);
        ul.appendChild(li);
    });
}



// ===== ADD TODO =====
async function addTodo() {
    const text = document.getElementById("todoInput").value;
    if (!text || !currentUserId) return;

    await fetch(`${API}/todos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: currentUserId, text })
    });

    document.getElementById("todoInput").value = "";
    loadTodos();
}


// ===== DELETE =====
async function deleteTodo(id) {
    await fetch(`${API}/todos/${id}`, { method: "DELETE" });
    loadTodos();
}

// ===== EDIT =====
async function editTodo(id, oldText) {
    const text = prompt("Edit todo:", oldText);
    if (!text) return;

    await fetch(`${API}/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
    });

    loadTodos();
}
function toggleTheme() {
    const body = document.getElementById("body");

    if (body.classList.contains("bright")) {
        body.classList.remove("bright");
        body.classList.add("dark");
        localStorage.setItem("theme", "dark");
    } else {
        body.classList.remove("dark");
        body.classList.add("bright");
        localStorage.setItem("theme", "bright");
    }
}
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
    document.getElementById("body").className = savedTheme;
}


// INIT
loadUsers();
