# Component Documentation

This document describes all React components in the react-task-manager application, their props, and usage.

## Component Overview

| Component      | File                                    | Type             | Description                                                    |
| -------------- | --------------------------------------- | ---------------- | -------------------------------------------------------------- |
| `App`          | `src/App.tsx`                           | Root             | Wraps the app in `TaskProvider` and `RouterProvider`           |
| `Dashboard`    | `src/pages/Dashboard.tsx`               | Page             | Main view: filter, form, search, and task list                 |
| `TaskDetail`   | `src/pages/TaskDetail.tsx`              | Page             | View a single task by ID; not-found state for invalid IDs      |
| `TaskProvider` | `src/contexts/TaskContext.tsx`          | Context Provider | Provides task state and CRUD operations to descendants         |
| `TaskForm`     | `src/components/forms/TaskForm.tsx`     | Form             | Create/edit task form with Zod validation                      |
| `TaskList`     | `src/components/tasks/TaskList.tsx`     | List (memoized)  | Renders `TaskItem` for each matching task; empty state         |
| `TaskItem`     | `src/components/tasks/TaskItem.tsx`     | Item (memoized)  | Single task: title, status, priority, due date, toggle, delete |
| `TaskFilter`   | `src/components/filters/TaskFilter.tsx` | Filter           | All / Active / Completed filter buttons                        |
| `TaskSearch`   | `src/components/search/TaskSearch.tsx`  | Input            | Real-time case-insensitive title search                        |

---

## Component Details

### App

**File:** `src/App.tsx`

The root component. Wraps the entire application in `TaskProvider` (for state management) and `RouterProvider` (for client-side routing).

No props.

### Dashboard

**File:** `src/pages/Dashboard.tsx`

The main dashboard view. Combines the filter, form, search, and task list into a single page. Uses `useTaskFilter()` and `useTaskSearch()` to derive the filtered task list.

**Props:** None.

### TaskDetail

**File:** `src/pages/TaskDetail.tsx`

Displays a single task's details by ID. Route: `/tasks/:taskId`.

**Props:** None (reads `taskId` from route params via `useParams`).

**Behavior:**

- Shows task title, description, priority, due date, status, creation date, and update date.
- If the task ID is invalid or not found, renders a "Task not found" message with a link back to the dashboard.
- Provides a "Back to dashboard" link.

### TaskProvider

**File:** `src/contexts/TaskContext.tsx`

Provides task state and CRUD operations to all descendant components via React Context.

**Props:**

| Prop       | Type              | Description                              |
| ---------- | ----------------- | ---------------------------------------- |
| `children` | `React.ReactNode` | Child components wrapped by the provider |

**Context value (`useTasks()` hook):**

| Property     | Type                                                       | Description                                          |
| ------------ | ---------------------------------------------------------- | ---------------------------------------------------- |
| `tasks`      | `Task[]`                                                   | All tasks (unfiltered)                               |
| `filter`     | `TaskFilter`                                               | Current status filter (`all`, `active`, `completed`) |
| `loading`    | `boolean`                                                  | Whether tasks are being loaded from storage          |
| `error`      | `string \| null`                                           | Error message if storage operation failed            |
| `addTask`    | `(input: CreateTaskInput) => void`                         | Create a new task                                    |
| `toggleTask` | `(id: string) => void`                                     | Toggle a task's completion status                    |
| `deleteTask` | `(id: string) => void`                                     | Delete a task by ID                                  |
| `editTask`   | `(id: string, changes: Partial<Omit<Task, 'id'>>) => void` | Edit a task's fields                                 |
| `setFilter`  | `(filter: TaskFilter) => void`                             | Change the status filter                             |

### TaskForm

**File:** `src/components/forms/TaskForm.tsx`

A controlled form for creating or editing tasks. Uses `react-hook-form` with Zod validation via the `useTaskValidation` hook.

**Props:**

| Prop       | Type         | Required | Description                                                                                   |
| ---------- | ------------ | -------- | --------------------------------------------------------------------------------------------- |
| `task`     | `Task`       | No       | When provided, the form operates in edit mode for this task and is pre-filled with its values |
| `onCancel` | `() => void` | No       | Called when the Cancel button is clicked (edit mode only)                                     |

**Behavior:**

- In creation mode: submits a new task via `addTask`.
- In editing mode: submits updates via `editTask` and shows a Cancel button.
- Validates title (required, max 100 chars), description (max 500 chars), due date (valid date), and priority (enum).

### TaskList

**File:** `src/components/tasks/TaskList.tsx`

Renders a list of `TaskItem` components, memoized with `React.memo` for performance. Shows an empty-state message when no tasks match.

**Props:**

| Prop           | Type     | Required | Description                                                                                   |
| -------------- | -------- | -------- | --------------------------------------------------------------------------------------------- |
| `tasks`        | `Task[]` | Yes      | The tasks to render                                                                           |
| `emptyMessage` | `string` | No       | Custom message shown when no tasks match (default: `"No tasks yet. Add one to get started."`) |

### TaskItem

**File:** `src/components/tasks/TaskItem.tsx`

Renders a single task with its title, description, priority, due date, completion status, toggle control, and delete control. Memoized with `React.memo`.

**Props:**

| Prop   | Type   | Required | Description        |
| ------ | ------ | -------- | ------------------ |
| `task` | `Task` | Yes      | The task to render |

**Behavior:**

- Clicking the completion toggle calls `toggleTask(task.id)`.
- Clicking the delete button calls `deleteTask(task.id)`.
- Completed tasks are shown with strikethrough text and reduced opacity.

### TaskFilter

**File:** `src/components/filters/TaskFilter.tsx`

A filter button group that lets users switch between All, Active, and Completed views.

**Props:** None.

**Behavior:**

- Uses `useTaskFilter()` to read and set the current filter.
- Each button has `role="radio"` and `aria-checked` for accessibility.

### TaskSearch

**File:** `src/components/search/TaskSearch.tsx`

A search input for filtering tasks by title in real time. Search is case-insensitive and matches partial titles.

**Props:**

| Prop          | Type                           | Required | Description                                                   |
| ------------- | ------------------------------ | -------- | ------------------------------------------------------------- |
| `onSearch`    | `(searchTerm: string) => void` | Yes      | Callback called whenever the search input changes             |
| `placeholder` | `string`                       | No       | Placeholder text for the input (default: `"Search tasks..."`) |

---

## Domain Types

### Task

**File:** `src/types/task.ts`

| Field         | Type             | Description                                     |
| ------------- | ---------------- | ----------------------------------------------- |
| `id`          | `string`         | Unique task identifier                          |
| `title`       | `string`         | Task title                                      |
| `description` | `string`         | Task description (empty string if not provided) |
| `dueDate`     | `string \| null` | ISO date string or null                         |
| `priority`    | `TaskPriority`   | `'low'`, `'medium'`, or `'high'`                |
| `status`      | `TaskStatus`     | `'active'` or `'completed'`                     |
| `createdAt`   | `string`         | ISO timestamp of creation                       |
| `updatedAt`   | `string`         | ISO timestamp of last update                    |

### TaskStatus

`'active'` or `'completed'`.

### TaskPriority

`'low'`, `'medium'`, or `'high'`.

### CreateTaskInput

| Field         | Type             | Required | Description                            |
| ------------- | ---------------- | -------- | -------------------------------------- |
| `title`       | `string`         | Yes      | Task title                             |
| `description` | `string`         | No       | Task description                       |
| `dueDate`     | `string \| null` | No       | ISO date string                        |
| `priority`    | `TaskPriority`   | No       | Task priority (defaults to `'medium'`) |

---

## Custom Hooks

### useTasks

**File:** `src/contexts/TaskContext.tsx`

Consumes the task context. Throws if used outside a `TaskProvider`.

**Returns:** `TaskContextValue` (see TaskProvider above).

### useTaskFilter

**File:** `src/hooks/useTaskFilter.ts`

Combines `useTasks()` with `getFilteredTasks()` to return the task list filtered by the current status filter.

**Returns:**

| Property    | Type                           | Description                   |
| ----------- | ------------------------------ | ----------------------------- |
| `tasks`     | `Task[]`                       | Tasks filtered by status      |
| `filter`    | `TaskFilter`                   | Current filter value          |
| `setFilter` | `(filter: TaskFilter) => void` | Function to change the filter |

### useTaskSearch

**File:** `src/hooks/useTaskSearch.ts`

Filters a task list by title (case-insensitive, partial match) after status filtering has been applied.

**Parameters:**

| Parameter    | Type         | Description               |
| ------------ | ------------ | ------------------------- |
| `tasks`      | `Task[]`     | The full task list        |
| `filter`     | `TaskFilter` | The current status filter |
| `searchTerm` | `string`     | The search string         |

**Returns:** `Task[]` — Tasks matching both the status filter and search term.

### useTaskValidation

**File:** `src/hooks/useTaskValidation.ts`

Sets up a `react-hook-form` instance with Zod validation via `zodResolver`.

**Parameters:**

| Parameter | Type   | Required | Description                                   |
| --------- | ------ | -------- | --------------------------------------------- |
| `task`    | `Task` | No       | When provided, the form operates in edit mode |

**Returns:**

| Property       | Type                           | Description                    |
| -------------- | ------------------------------ | ------------------------------ |
| `form`         | `UseFormReturn<TaskFormInput>` | React Hook Form instance       |
| `isEditMode`   | `boolean`                      | Whether a task is being edited |
| `errors`       | `FieldErrors<TaskFormInput>`   | Validation errors              |
| `isSubmitting` | `boolean`                      | Whether the form is submitting |

**Validation rules:**

- `title`: required, max 100 characters
- `description`: max 500 characters (optional)
- `dueDate`: must be a valid date string (optional, nullable)
- `priority`: must be `'low'`, `'medium'`, or `'high'`
