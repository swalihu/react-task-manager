# Component Hierarchy

```
App
├── TaskProvider (Context)
│   ├── Dashboard (page)
│   │   ├── TaskForm
│   │   │   └── useTaskValidation (hook)
│   │   ├── TaskSearch
│   │   ├── TaskFilter
│   │   ├── TaskList
│   │   │   └── TaskItem (memoized)
│   │   └── EmptyState (when no tasks match)
│   └── TaskDetail (page, route /tasks/:id)
│       └── NotFound (invalid task id)
```

## Components

| Component    | Type            | Purpose                                                        |
| ------------ | --------------- | -------------------------------------------------------------- |
| `App`        | Root            | Wraps everything in `TaskProvider`; sets up React Router       |
| `Dashboard`  | Page            | Main view: form, search, filter, task list                     |
| `TaskForm`   | Form            | Create/edit task with Zod validation                           |
| `TaskSearch` | Input           | Real-time case-insensitive title search                        |
| `TaskFilter` | Select          | All / Active / Completed filter                                |
| `TaskList`   | List (memoized) | Renders `TaskItem` for each matching task                      |
| `TaskItem`   | Item (memoized) | Single task: title, status, priority, due date, toggle, delete |
| `EmptyState` | Message         | Shown when no tasks match the current filter/search            |
| `TaskDetail` | Page            | View a single task by ID (route `/tasks/:id`)                  |
| `NotFound`   | Fallback        | Shown for invalid task IDs                                     |

## Hooks

| Hook                  | Purpose                                         |
| --------------------- | ----------------------------------------------- |
| `useTasks()`          | Consume task context (tasks + dispatch actions) |
| `useTaskFilter()`     | Derive filtered task list from status filter    |
| `useTaskSearch()`     | Derive filtered task list from title search     |
| `useTaskValidation()` | Zod-based validation for create/edit forms      |

## Services

| Service       | Purpose                                                    |
| ------------- | ---------------------------------------------------------- |
| `taskStorage` | localStorage CRUD + JSON serialization with error handling |
