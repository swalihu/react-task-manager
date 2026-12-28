# Changelog

## [v1.0.0] - 2026-12-24

### Initial Release

react-task-manager v1.0.0 is a client-side task management application built with React, TypeScript, and Vite. All data is persisted in the browser's `localStorage`, so tasks survive page reloads without a backend.

### Features

- **Task Management**: Create, edit, complete, and delete tasks with title, description, due date, and priority
- **Task Filtering**: Filter tasks by status (All, Active, Completed)
- **Task Search**: Search tasks by title with case-insensitive, real-time matching
- **Local Persistence**: All tasks are saved to `localStorage` and survive page reloads
- **Empty States**: Informative messages when no tasks exist or no results match
- **Client-Side Routing**: Dashboard (`/`) and task detail (`/tasks/:id`) pages with React Router
- **Form Validation**: Zod-based validation for task creation and editing forms
- **Responsive UI**: Tailwind CSS styling that works on desktop and mobile

### Technology Stack

- React 18 + TypeScript
- Vite (build tool / dev server)
- Tailwind CSS + PostCSS + Autoprefixer
- Vitest + React Testing Library + jsdom (testing)
- ESLint + Prettier + Husky + lint-staged (code quality)
- React Router v6 (client-side routing)
- Zod (form validation)
- React Hook Form (form handling)

### Installation

```sh
git clone https://github.com/swalihu/react-task-manager.git
cd react-task-manager
npm install
npm run dev
```

### Available Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build for production (`dist/`) |
| `npm run lint` | Run ESLint |
| `npm run format` | Check formatting with Prettier |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run the Vitest test suite |

### Commit Conventions

This project uses [Conventional Commits](https://www.conventionalcommits.org/) (e.g., `feat:`, `fix:`, `docs:`, `chore:`, `test:`, `refactor:`, `perf:`, `ci:`).

### Contributing

See [docs/contributing.md](docs/contributing.md) for the full contribution guide, including local development setup, commit conventions, and pull request instructions.

### License

MIT
