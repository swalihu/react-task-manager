# react-task-manager

A client-side task management application built with React, TypeScript, and Vite. Tasks are persisted in `localStorage`, so data survives page reloads without a backend.

## Technology stack

- React 18 + TypeScript
- Vite (build tool / dev server)
- Tailwind CSS + PostCSS + Autoprefixer
- Vitest + React Testing Library + jsdom (testing)
- ESLint + Prettier + Husky + lint-staged (code quality)

## Installation

```sh
# Clone the repository
git clone https://github.com/swalihu/react-task-manager.git
cd react-task-manager

# Install dependencies
npm install
```

## Available scripts

| Script            | Purpose                              |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server            |
| `npm run build`   | Build for production (`dist/`)       |
| `npm run lint`    | Run ESLint                           |
| `npm run format`  | Check formatting with Prettier       |
| `npm run preview` | Preview the production build locally |

## Development workflow

1. Create a branch for the task (e.g. `main` → feature branch).
2. Implement the change and add/update tests.
3. Run verification: `lint -> typecheck` (`npm run lint`, `npx tsc --noEmit`). Tests are added in a later phase once Vitest is configured.
4. Commit using Conventional Commits.
5. Push the branch and open a pull request.

Pre-commit hooks (Husky + lint-staged) run ESLint and Prettier on staged files automatically.
