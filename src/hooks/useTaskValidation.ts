import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { taskFormSchema, type TaskFormInput } from '../lib/validation';
import type { Task } from '../types';

interface UseTaskValidationOptions {
  /** When provided, the form operates in edit mode for this task. */
  task?: Task;
}

export function useTaskValidation({ task }: UseTaskValidationOptions = {}) {
  const isEditMode = !!task;

  const form = useForm<TaskFormInput>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      title: task?.title ?? '',
      description: task?.description ?? '',
      dueDate: task?.dueDate ?? null,
      priority: task?.priority ?? 'medium',
    },
  });

  return {
    form,
    isEditMode,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
  };
}

export type { TaskFormInput };
