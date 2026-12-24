import type { CreateTaskInput, Task } from '../types';

const STORAGE_KEY = 'react-task-manager-tasks';

/**
 * Generates a UUID-based task ID to prevent collisions across sessions.
 */
export function generateTaskId(): string {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID();
  }
  // Fallback for environments without crypto.randomUUID
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

/**
 * Reads and deserializes tasks from localStorage.
 * Returns an empty array when the key is missing or the stored data is corrupted.
 */
export function getTasks(): Task[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null || raw === undefined) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed as Task[];
  } catch {
    // Corrupted JSON or storage access error — fail safely with an empty list.
    return [];
  }
}

/**
 * Persists the full task list to localStorage as JSON.
 */
function saveTasks(tasks: Task[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Storage error (e.g. quota exceeded, private mode) — swallowed so the
    // app keeps running; the reducer can decide how to surface it.
  }
}

/**
 * Maximum number of attempts to generate a unique ID before giving up.
 */
const MAX_ID_GENERATION_ATTEMPTS = 10;

/**
 * Generates a UUID-based task ID that does not collide with existing tasks.
 */
export function generateUniqueTaskId(existingIds: string[]): string {
  const existing = new Set(existingIds);
  for (let i = 0; i < MAX_ID_GENERATION_ATTEMPTS; i++) {
    const id = generateTaskId();
    if (!existing.has(id)) {
      return id;
    }
  }
  throw new Error(
    'Unable to generate a unique task ID after multiple attempts'
  );
}

/**
 * Creates a new task with a generated ID and timestamps.
 * Ensures the generated ID does not collide with any existing task ID,
 * so duplicate IDs cannot be persisted.
 */
export function createTask(input: CreateTaskInput): Task {
  const now = new Date().toISOString();
  const existingIds = getTasks().map((task) => task.id);
  const id = generateUniqueTaskId(existingIds);
  const task: Task = {
    id,
    title: input.title,
    description: input.description ?? '',
    dueDate: input.dueDate ?? null,
    priority: input.priority ?? 'medium',
    status: 'active',
    createdAt: now,
    updatedAt: now,
  };
  const tasks = getTasks();
  tasks.push(task);
  saveTasks(tasks);
  return task;
}

/**
 * Retrieves a single task by ID. Returns undefined when not found.
 */
export function getTaskById(id: string): Task | undefined {
  return getTasks().find((task) => task.id === id);
}

/**
 * Updates an existing task's fields. Returns the updated task or undefined if not found.
 */
export function updateTask(
  id: string,
  updates: Partial<Omit<Task, 'id'>>
): Task | undefined {
  const tasks = getTasks();
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    return undefined;
  }
  const updated: Task = {
    ...tasks[index],
    ...updates,
    id, // id is immutable
    updatedAt: new Date().toISOString(),
  };
  tasks[index] = updated;
  saveTasks(tasks);
  return updated;
}

/**
 * Deletes a task by ID. Returns true if a task was removed.
 */
export function deleteTask(id: string): boolean {
  const tasks = getTasks();
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    return false;
  }
  tasks.splice(index, 1);
  saveTasks(tasks);
  return true;
}
