import type { Task } from '../../types';
import { useTasks } from '../../contexts/TaskContext';

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const { toggleTask, deleteTask } = useTasks();

  const priorityStyles: Record<string, string> = {
    low: 'text-green-600 border-green-200',
    medium: 'text-yellow-600 border-yellow-200',
    high: 'text-red-600 border-red-200',
  };

  return (
    <li
      className={`
        flex items-center justify-between gap-3 p-3 rounded-lg border
        bg-white ${task.status === 'completed' ? 'bg-gray-50/50' : 'bg-white'}
        ${task.status === 'completed' ? 'opacity-75' : 'opacity-100'}`}
      key={task.id}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <button
          type="button"
          className="flex-shrink-0 rounded-full border-2 border-dotted p-1 focus:outline-none"
          aria-label={`Mark "${task.title}" as ${task.status === 'active' ? 'incomplete' : 'complete'}`}
          onClick={() => toggleTask(task.id)}
        >
          <span
            className={`block w-5 h-5 rounded-full ${
              task.status === 'completed'
                ? 'bg-green-600 border-green-600'
                : 'border-gray-300 bg-transparent'
            }`}
          >
            {task.status === 'completed' && (
              <svg
                className="w-3 h-3 text-white"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            )}
          </span>
        </button>
        <div className="flex flex-col flex-1 min-w-0">
          <h3
            className={`text-sm font-semibold leading-tight truncate ${
              task.status === 'completed'
                ? 'line-through text-gray-400'
                : 'text-gray-800'
            }`}
            title={task.title}
          >
            {task.title}
          </h3>
          {task.description && (
            <p
              className={`text-xs leading-relaxed truncate ${
                task.status === 'completed'
                  ? 'line-through text-gray-400'
                  : 'text-gray-600'
              }`}
              title={task.description}
            >
              {task.description}
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <span
          className={`text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded ${
            priorityStyles[task.priority]
          }`}
        >
          {task.priority}
        </span>
        {task.dueDate && (
          <span className="text-xs text-gray-500 whitespace-nowrap">
            {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
        <button
          type="button"
          className="text-gray-400 hover:text-red-600 focus:outline-none"
          aria-label={`Delete "${task.title}"`}
          onClick={() => deleteTask(task.id)}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.671a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.1 48.1 0 00-3.478-.997m-2.958-.997c-.265-.097-.53-.204-.792-.317m.792.318c.26-.097.52-.204.782-.316m-.782.316c-.497-.147-.997-.306-1.494-.467m-1.494.467c-.497-.147-.997-.306-1.494-.467m2.988.934c.342.052.682.107 1.022.166m-1.022-.165L21.75 17.25a.75.75 0 11-1.5 0L20.25 15.75l-1.5 1.5a.75.75 0 01-1.061-.06l-1.5-1.5a.75.75 0 11 1.061-1.06l1.5 1.5 1.5-1.5a.75.75 0 11 1.061 1.06l-1.5 1.5z"
            />
          </svg>
        </button>
      </div>
    </li>
  );
}
