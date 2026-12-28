import { getFilteredTasks } from '../reducers/taskReducer';
import type { Task } from '../types';
import type { TaskFilter } from '../reducers/taskReducer';

/**
 * Combines status filtering with case-insensitive title search.
 * First filters tasks by status, then by search term.
 */
export function useTaskSearch(
  tasks: Task[],
  filter: TaskFilter,
  searchTerm: string
): Task[] {
  const filteredByStatus = getFilteredTasks(tasks, filter);

  const trimmed = searchTerm.trim();
  if (!trimmed) {
    return filteredByStatus;
  }

  const term = trimmed.toLowerCase();
  return filteredByStatus.filter((task) =>
    task.title.toLowerCase().includes(term)
  );
}
