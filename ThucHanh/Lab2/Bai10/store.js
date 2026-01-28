export const store = {
    tasks: JSON.parse(localStorage.getItem("tasks")) || [],

    saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(this.tasks));
    },

    saveRoute(route) {
        localStorage.setItem("lastRoute", route);
    },

    getLastRoute() {
        return localStorage.getItem("lastRoute");
    }
};
