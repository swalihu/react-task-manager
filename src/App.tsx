import { TaskProvider } from './contexts/TaskContext';
import { TaskFilter } from './components/filters/TaskFilter';
import { TaskList } from './components/tasks/TaskList';
import { TaskForm } from './components/forms/TaskForm';
import { useTaskFilter } from './hooks/useTaskFilter';

function Dashboard() {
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

function App() {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-gray-100 p-4">
        <h1 className="text-2xl font-bold text-blue-600 mb-6">Task Manager</h1>
        <Dashboard />
      </div>
    </TaskProvider>
  );
}

export default App;
