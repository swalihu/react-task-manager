# react-task-manager

A client-side task management application built with React, TypeScript, and Vite. Tasks are persisted in `localStorage`, so data survives page reloads without a backend.

[![CI](https://github.com/swalihu/react-task-manager/actions/workflows/ci.yml/badge.svg)](https://github.com/swalihu/react-task-manager/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.x-yellow.svg)](https://vitejs.dev/)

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
3. Run verification: `lint -> typecheck -> test` (`npm run lint`, `npx tsc --noEmit`, `npm test`).
4. Commit using Conventional Commits.
5. Push the branch and open a pull request.

Pre-commit hooks (Husky + lint-staged) run ESLint and Prettier on staged files automatically.

## Usage examples

### Create a task

```tsx
import { useTasks } from './contexts/TaskContext';

function AddTaskButton() {
  const { addTask } = useTasks();

  return (
    <button onClick={() => addTask({ title: 'New task', priority: 'high' })}>
      Add Task
    </button>
  );
}
```

### Filter tasks by status

```tsx
import { useTaskFilter } from './hooks/useTaskFilter';

function MyFilter() {
  const { filter, setFilter } = useTaskFilter();

  return <button onClick={() => setFilter('completed')}>Show Completed</button>;
}
```

### Search tasks by title

```tsx
import { useTaskSearch } from './hooks/useTaskSearch';
import { useTasks } from './contexts/TaskContext';

function MySearch() {
  const { tasks } = useTasks();
  const { filter } = useTaskFilter();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTasks = useTaskSearch(tasks, filter, searchTerm);

  return (
    <>
      <input
        type="search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search tasks..."
      />
      {filteredTasks.map((task) => (
        <div key={task.id}>{task.title}</div>
      ))}
    </>
  );
}
```

### Mark a task complete

```tsx
import { useTasks } from './contexts/TaskContext';

function ToggleButton({ taskId }: { taskId: string }) {
  const { toggleTask } = useTasks();

  return <button onClick={() => toggleTask(taskId)}>Toggle Completion</button>;
}
```
