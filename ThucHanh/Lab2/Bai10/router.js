import {
    HomeView,
    TasksView,
    AboutView,
    NotFoundView
} from "./views.js";
import { store } from "./store.js";

const routes = {
    "/home": HomeView,
    "/tasks": TasksView,
    "/about": AboutView
};

export function router() {
    const app = document.getElementById("app");
    const hash = location.hash.replace("#", "") || "/home";

    store.saveRoute(hash);

    const view = routes[hash] || NotFoundView;
    app.innerHTML = view();
}
