# Todo App Vue

A modern, responsive to-do list powered by Vue 3, Vite, and the Composition API. Tasks persist automatically via `localStorage`, and the UI features smooth transitions, inline editing, and accessible controls.

## Getting Started

```bash
npm install
npm run dev
```

Open the app at the URL shown in your terminal (default `http://localhost:5173`).

## Features

- Add, edit, toggle, and delete tasks.
- Assign priorities (High/Medium/Low) and filter by what matters.
- Optional due dates with “due soon” alerts and overdue highlighting.
- Quick stats for remaining, high-priority, and upcoming items.
- Filter by *All*, *Active*, or *Completed* plus priority tabs.
- Clear completed tasks in a single click.
- `localStorage` persistence.
- Animated list transitions via `<TransitionGroup>`.
- Responsive, touch-friendly UI with light/dark support.
- Shared state handled through a reusable composable.

## Project Structure

```
todo-app-vue/
├── public/
│   └── index.html
├── src/
│   ├── App.vue
│   ├── main.ts
│   ├── assets/
│   │   └── styles.css
│   ├── components/
│   │   ├── TodoFooter.vue
│   │   ├── TodoHeader.vue
│   │   ├── TodoInput.vue
│   │   ├── TodoItem.vue
│   │   ├── TodoList.vue
│   │   └── TodoFilters.vue
│   └── composables/
│       └── useTodos.js
├── package.json
├── tsconfig.json
├── vite.config.js
└── README.md
```

## Available Scripts

- `npm run dev` – Start the Vite dev server.
- `npm run build` – Build for production.
- `npm run preview` – Preview the production build.
- `npm run lint` – Run ESLint on source files.

## Linting & Formatting

ESLint (with the recommended Vue plugin) and Prettier are configured for consistent code style. Adjust `.eslintrc.cjs` or add a Prettier config to tailor the rules.

## Customization Ideas

- Group tasks into projects or folders.
- Sync across devices via a backend API.
- Add drag-and-drop ordering with `vueuse/motion`.
- Extend dark-mode theme or add custom palettes.
