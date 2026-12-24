# Product Requirements

## 1. Overview

react-task-manager is a client-side task management application. Users can create, edit, complete, delete, filter, and search tasks. All data is persisted in the browser's `localStorage`, so tasks survive page reloads without a backend or account.

## 2. Functional Requirements

### FR-1 — Task Creation

Users can create a new task with a title, optional description, optional due date, and a priority level. New tasks default to "active" (not completed).

### FR-2 — Task Editing

Users can edit an existing task's title, description, due date, and priority. Editing does not change the task's creation order or completion status unless explicitly toggled.

### FR-3 — Task Deletion

Users can delete an existing task. Deleted tasks are removed from the list and from `localStorage`.

### FR-4 — Task Completion

Users can toggle a task between "active" and "completed" states. Completed tasks remain visible unless filtered out.

### FR-5 — Task Filtering

Users can filter the task list by status: All, Active, or Completed. The filter selection updates the displayed tasks in real time.

### FR-6 — Task Search

Users can search tasks by title. Search is case-insensitive and matches partial titles. Search can be combined with status filtering.

### FR-7 — Local Persistence

All tasks are persisted to `localStorage`. Data survives page reloads. Corrupted or missing stored data is handled safely without crashing the app.

## 3. Non-Functional Requirements

### NF-1 — Performance

Task list rendering must remain responsive for typical personal task volumes (tens to low hundreds of tasks). TaskItem and TaskList are memoized to avoid unnecessary re-renders.

### NF-2 — Accessibility

Form inputs have associated labels. Interactive controls (toggle, delete, filter) are keyboard operable.

### NF-3 — Reliability

Corrupted JSON in `localStorage` must not crash the application. Missing storage keys are treated as an empty task list. Storage errors are handled gracefully.

### NF-4 — Client-Side Only

No backend, authentication, or network requests are required. All state lives in the browser.

## 4. Scope (v1.0.0)

In scope: task CRUD, completion toggle, status filtering, title search, localStorage persistence, client-side routing (dashboard + task detail), empty states, form validation with Zod.

Out of scope (post-v1.0.0): REST API integration, authentication, task categories/tags, drag-and-drop reordering, notifications, dark mode, export/import.
