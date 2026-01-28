let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById("input");
    if (!input.value) return;

    tasks.push({
        id: Date.now(),
        title: input.value,
        done: false,
        createdAt: Date.now()
    });

    input.value = "";
    save();
    render();
}

function toggle(id) {
    tasks = tasks.map(t =>
        t.id === id ? { ...t, done: !t.done } : t
    );
    save();
    render();
}

function removeTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    save();
    render();
}

function setFilter(f) {
    filter = f;
    render();
}

function render() {
    const list = document.getElementById("list");
    list.innerHTML = "";

    let filtered = tasks;
    if (filter === "active") filtered = tasks.filter(t => !t.done);
    if (filter === "done") filtered = tasks.filter(t => t.done);

    filtered.forEach(t => {
        const li = document.createElement("li");
        li.innerHTML = `
      <span class="${t.done ? 'done' : ''}"
            onclick="toggle(${t.id})">${t.title}</span>
      <button onclick="removeTask(${t.id})">❌</button>
    `;
        list.appendChild(li);
    });
}

render();
