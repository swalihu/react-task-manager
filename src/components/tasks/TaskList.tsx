import type { Task } from '../../types';
import { TaskItem } from './TaskItem';
import { memo } from 'react';

interface TaskListProps {
  tasks: Task[];
  /** Message shown when there are no tasks to display (e.g. no filter matches). */
  emptyMessage?: string;
}

const TaskListInner = ({ tasks, emptyMessage }: TaskListProps) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">
          {emptyMessage ?? 'No tasks yet. Add one to get started.'}
        </p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-gray-200" role="list" aria-label="Task list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
};

export const TaskList = memo(TaskListInner);
