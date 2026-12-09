# Taskflow

A small task-management workspace built with React, Vite, and React Router. The Tasks page loads todos from [JSONPlaceholder](https://jsonplaceholder.typicode.com/todos).

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` to create a production build and `npm run lint` to check the project.

## How it works

- `src/App.jsx` wraps the routes in `BrowserRouter`. The index route renders Home, and `/tasks` renders Tasks.
- `src/components/Layout.jsx` is the shared page shell. Its `NavLink` elements know which route is active, and `Outlet` displays the matching page inside the shell.
- `src/pages/Home.jsx` shows the dashboard welcome and links to the task list.
- `src/pages/Tasks.jsx` fetches todos in an async function called from `useEffect`. `useState` stores the tasks and loading/error state; `.map()` renders each task as a table row. The effect aborts its request when the page unmounts, and the refresh/retry buttons request the list again.
