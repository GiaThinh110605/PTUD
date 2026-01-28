import { router } from "./router.js";
import { store } from "./store.js";

window.addEventListener("hashchange", router);
window.addEventListener("load", () => {
    const last = store.getLastRoute();
    if (last) location.hash = `#${last}`;
    else router();
});

// expose cho TasksView
window.addTask = function () {
    const input = document.getElementById("taskInput");
    if (!input.value) return;

    store.tasks.push(input.value);
    store.saveTasks();
    router();
};
