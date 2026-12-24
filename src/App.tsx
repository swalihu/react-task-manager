import { TaskProvider, useTasks } from './contexts/TaskContext';
import { TaskFilter } from './components/filters/TaskFilter';
import { TaskList } from './components/tasks/TaskList';
import { TaskForm } from './components/forms/TaskForm';

function Dashboard() {
  const { tasks } = useTasks();

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <TaskFilter />
      <TaskForm />
      <TaskList tasks={tasks} />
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
