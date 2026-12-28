import { useParams, Link } from 'react-router-dom';
import { useTasks } from '../contexts/TaskContext';

export function TaskDetail() {
  const { taskId } = useParams<{ taskId: string }>();
  const { tasks } = useTasks();

  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return (
      <div className="max-w-xl mx-auto py-12 text-center">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Task not found
        </h2>
        <p className="text-gray-500 mb-6">
          The task you requested does not exist.
        </p>
        <Link
          to="/"
          className="inline-flex items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600"
        >
          Back to dashboard
        </Link>
      </div>
    );
  }

  const priorityStyles: Record<string, string> = {
    low: 'text-green-600 border-green-200',
    medium: 'text-yellow-600 border-yellow-200',
    high: 'text-red-600 border-red-200',
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <Link
            to="/"
            className="text-sm text-blue-600 hover:underline focus:outline-none"
          >
            ← Back to dashboard
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <button
            type="button"
            className="flex-shrink-0 rounded-full border-2 border-dotted p-1 focus:outline-none"
            onClick={() => {
              // Toggle via context would be ideal, but TaskDetail is read-only
              // in v1; navigation back is the primary action here.
            }}
            disabled
            aria-pressed={task.status === 'completed'}
          >
            <span
              className={`block w-5 h-5 rounded-full ${task.status === 'completed' ? 'bg-green-600 border-green-600' : 'border-gray-300 bg-transparent'}`}
            />
          </button>
          <div className="flex flex-col flex-1 min-w-0">
            <h1
              className={`text-2xl font-bold leading-tight ${task.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-900'}`}
            >
              {task.title}
            </h1>
            {task.description && (
              <p
                className={`mt-2 text-gray-600 ${task.status === 'completed' ? 'line-through' : ''}`}
              >
                {task.description}
              </p>
            )}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-4">
          <span
            className={`text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded ${priorityStyles[task.priority]}`}
          >
            {task.priority}
          </span>
          {task.dueDate && (
            <span className="text-sm text-gray-500">
              Due: {new Date(task.dueDate).toLocaleDateString()}
            </span>
          )}
          <span
            className={`text-sm font-medium ${
              task.status === 'completed' ? 'text-green-600' : 'text-blue-600'
            }`}
          >
            {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
          <span>Created:</span>
          <span>{new Date(task.createdAt).toLocaleDateString()}</span>
          <span>Updated:</span>
          <span>{new Date(task.updatedAt).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
}
