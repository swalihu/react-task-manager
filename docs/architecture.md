# Technical Architecture

## 1. Application Architecture

react-task-manager is a single-page, client-side React application built with Vite. There is no backend — all state lives in the browser and is persisted to `localStorage`. The app follows a unidirectional data flow: UI components dispatch actions through React Context → reducer → storage service → `localStorage`.

## 2. Layering

| Layer        | Responsibility                                                    | Location                                                      |
| ------------ | ----------------------------------------------------------------- | ------------------------------------------------------------- |
| Presentation | React components that render UI and handle user events            | `src/components/`, `src/pages/`                               |
| State        | Task list state, filter, search, loading via Context + useReducer | `src/contexts/TaskContext.tsx`, `src/reducers/taskReducer.ts` |
| Persistence  | CRUD + serialization for `localStorage`                           | `src/services/taskStorage.ts`                                 |
| Validation   | Zod schemas for task create/edit input                            | `src/lib/validation.ts`, `src/hooks/useTaskValidation.ts`     |
| Routing      | Client-side routes (dashboard, task detail)                       | `src/routes/index.tsx`, React Router v6                       |
| Domain       | TypeScript interfaces/types for tasks                             | `src/types/task.ts`                                           |

## 3. State-Management Approach

- **Context + useReducer** (`TaskContext.tsx` + `taskReducer.ts`): single source of truth for tasks, filter, and search state. Actions: `ADD_TASK`, `TOGGLE_TASK`, `DELETE_TASK`, `EDIT_TASK`, `SET_FILTER`, `SET_SEARCH`.
- **localStorage integration**: the reducer delegates persistence to `taskStorage`. Tasks are loaded from `localStorage` on initialization and written back on every mutating action.
- **UUID-based IDs**: task IDs are generated with `crypto.randomUUID()` to prevent duplicate IDs across sessions.
- Components consume state via `useTasks()` and dispatch actions; they never call `taskStorage` directly.

## 4. Storage-Service Architecture

`src/services/taskStorage.ts` exposes:

- `getTasks(): Task[]` — read + deserialize, handles corrupted JSON and missing keys
- `saveTask(task): Task` — create with generated ID
- `updateTask(id, partial): Task` — edit existing task
- `deleteTask(id): void` — remove task
- All mutations go through `JSON.stringify`/`JSON.parse` with try/catch; corrupted data falls back to an empty list rather than crashing.

## 5. Data Flow

1. User interacts with a component (e.g. submits TaskForm).
2. Component calls a context action (e.g. `addTask(input)`).
3. Context dispatches a reducer action.
4. Reducer computes the new state and calls `taskStorage` to persist.
5. Context notifies subscribers; components re-render with the new task list.
6. Filter/search are derived from the same state, so the displayed list updates reactively.

## 6. Routing

React Router v6 provides client-side routes:

- `/` — Dashboard (task list + filters + search + creation form)
- `/tasks/:id` — Task detail view
- Invalid task IDs render a not-found state.

## 7. Styling

Tailwind CSS via PostCSS + Autoprefixer. Utility classes are applied inline in components; no custom CSS files beyond the Tailwind directives in `src/index.css`.
