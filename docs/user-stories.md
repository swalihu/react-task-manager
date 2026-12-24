# User Stories

## US-1 — Create a task

**As a** user,  
**I want to** create a new task with a title,  
**so that** I can track work I need to do.

### Acceptance Criteria

- [ ] Submitting a valid title creates a new task in the list.
- [ ] A new task defaults to "active" (not completed).
- [ ] Optional description, due date, and priority can be provided.
- [ ] Invalid submissions (e.g. empty title) are rejected with a clear error message.
- [ ] The new task persists after page reload.

## US-2 — Edit a task

**As a** user,  
**I want to** edit an existing task's title, description, due date, and priority,  
**so that** I can keep task details up to date.

### Acceptance Criteria

- [ ] Editing a task updates its fields in the list.
- [ ] Editing does not change the task's completion status.
- [ ] Invalid edits are rejected with a clear error message.
- [ ] Changes persist after page reload.

## US-3 — Delete a task

**As a** user,  
**I want to** delete a task,  
**so that** I can remove tasks I no longer need.

### Acceptance Criteria

- [ ] Deleting a task removes it from the list.
- [ ] The deleted task is removed from `localStorage`.
- [ ] Deletion cannot be undone (no trash/undo in v1.0.0).

## US-4 — Mark a task complete/incomplete

**As a** user,  
**I want to** toggle a task's completion status,  
**so that** I can track progress on my work.

### Acceptance Criteria

- [ ] Clicking the completion toggle switches a task between active and completed.
- [ ] The toggle state updates immediately in the UI.
- [ ] Completion state persists after page reload.

## US-5 — Filter tasks by status

**As a** user,  
**I want to** filter tasks by All / Active / Completed,  
**so that** I can focus on the subset of tasks I care about.

### Acceptance Criteria

- [ ] "All" shows every task.
- [ ] "Active" shows only incomplete tasks.
- [ ] "Completed" shows only completed tasks.
- [ ] Changing the filter updates the displayed list in real time.

## US-6 — Search tasks by title

**As a** user,  
**I want to** search tasks by title,  
**so that** I can quickly find a specific task.

### Acceptance Criteria

- [ ] Typing in the search input filters tasks by title match.
- [ ] Search is case-insensitive.
- [ ] Partial title matches are returned.
- [ ] Search works in combination with status filtering.
- [ ] A "no matches" state is shown when nothing matches.

## US-7 — Persist tasks across reloads

**As a** user,  
**I want to** find my tasks still there when I refresh the page,  
**so that** my data is not lost between sessions.

### Acceptance Criteria

- [ ] Tasks created in one session are present after a page reload.
- [ ] Edits, deletions, and completion toggles persist after reload.
- [ ] Corrupted `localStorage` data is handled safely (app does not crash).
- [ ] Missing `localStorage` keys are treated as an empty list.

## US-8 — Empty state

**As a** user,  
**I want to** see a helpful message when there are no tasks,  
**so that** I know the list is empty and not broken.

### Acceptance Criteria

- [ ] An informative message is shown when the task list is empty.
- [ ] An informative message is shown when a filter/search returns no matches.
