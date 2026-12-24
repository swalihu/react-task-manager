import { z } from 'zod';

export const taskFormSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(100, 'Title must be 100 characters or fewer'),
  description: z
    .string()
    .max(500, 'Description must be 500 characters or fewer')
    .optional(),
  dueDate: z
    .string()
    .nullable()
    .optional()
    .refine(
      (val) => val == null || val === '' || !isNaN(Date.parse(val)),
      'Due date must be a valid date'
    ),
  priority: z.enum(['low', 'medium', 'high']),
});

export type TaskFormInput = z.infer<typeof taskFormSchema>;
