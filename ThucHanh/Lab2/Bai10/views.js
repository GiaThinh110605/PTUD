import { store } from "./store.js";

export const HomeView = () => `
  <h2>Home</h2>
  <p>Welcome to Mini SPA 🚀</p>
`;

export const AboutView = () => `
  <h2>About</h2>
  <p>Hash Router demo</p>
`;

export const TasksView = () => `
  <h2>Tasks</h2>
  <input id="taskInput" placeholder="New task">
  <button onclick="addTask()">Add</button>
  <ul>
    ${store.tasks.map(t => `<li>${t}</li>`).join("")}
  </ul>
`;

export const NotFoundView = () => `
  <h2>404</h2>
  <p>Page not found</p>
`;
