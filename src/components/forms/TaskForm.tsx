import { useCallback } from 'react';
import { useTasks } from '../../contexts/TaskContext';
import { useTaskValidation } from '../../hooks/useTaskValidation';
import type { Task } from '../../types';

interface TaskFormProps {
  /** When provided, the form operates in edit mode for this task. */
  task?: Task;
  onCancel?: () => void;
}

export function TaskForm({ task, onCancel }: TaskFormProps) {
  const { addTask, editTask } = useTasks();
  const { form, isEditMode, errors, isSubmitting } = useTaskValidation({
    task,
  });

  const onSubmit = useCallback(
    (data: unknown) => {
      const formData = data as Parameters<typeof addTask>[0];
      if (isEditMode && task) {
        editTask(task.id, {
          title: formData.title,
          description: formData.description,
          dueDate: formData.dueDate,
          priority: formData.priority,
        });
      } else {
        addTask({
          title: formData.title,
          description: formData.description,
          dueDate: formData.dueDate,
          priority: formData.priority,
        });
      }
    },
    [addTask, editTask, task, isEditMode]
  );

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-4"
      noValidate
    >
      <div>
        <label
          htmlFor="title"
          className="block text-sm font-medium text-gray-700"
        >
          Title
        </label>
        <input
          id="title"
          {...form.register('title')}
          className="mt-1 block w-full rounded-md border-gray-300"
          placeholder="What needs to be done?"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-gray-700"
        >
          Description
        </label>
        <textarea
          id="description"
          {...form.register('description')}
          className="mt-1 block w-full rounded-md border-gray-300"
          rows={3}
          placeholder="Optional details"
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-600">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="dueDate"
            className="block text-sm font-medium text-gray-700"
          >
            Due date
          </label>
          <input
            id="dueDate"
            type="date"
            {...form.register('dueDate')}
            className="mt-1 block w-full rounded-md border-gray-300"
          />
          {errors.dueDate && (
            <p className="mt-1 text-sm text-red-600">
              {errors.dueDate.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="priority"
            className="block text-sm font-medium text-gray-700"
          >
            Priority
          </label>
          <select
            id="priority"
            {...form.register('priority')}
            className="mt-1 block w-full rounded-md border-gray-300"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          {errors.priority && (
            <p className="mt-1 text-sm text-red-600">
              {errors.priority.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 pt-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isSubmitting}
        >
          {isEditMode ? 'Save changes' : 'Create task'}
        </button>

        {isEditMode && onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-transparent px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-600"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
