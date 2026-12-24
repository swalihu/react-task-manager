import { useTasks } from '../contexts/TaskContext';
import { getFilteredTasks } from '../reducers/taskReducer';

export function useTaskFilter() {
  const { tasks, filter, setFilter } = useTasks();
  const filteredTasks = getFilteredTasks(tasks, filter);

  return {
    tasks: filteredTasks,
    filter,
    setFilter,
  };
}
