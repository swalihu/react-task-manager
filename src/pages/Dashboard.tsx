import { TaskFilter } from '../components/filters/TaskFilter';
import { TaskList } from '../components/tasks/TaskList';
import { TaskForm } from '../components/forms/TaskForm';
import { useTaskFilter } from '../hooks/useTaskFilter';

export function Dashboard() {
  const { tasks: filteredTasks, filter } = useTaskFilter();

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <TaskFilter />
      <TaskForm />
      <TaskList
        tasks={filteredTasks}
        emptyMessage={
          filter === 'all'
            ? 'No tasks yet. Add one to get started.'
            : 'No tasks match your filter.'
        }
      />
    </div>
  );
}
