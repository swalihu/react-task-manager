import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskContext from '../../../contexts/TaskContext';
import { taskFormSchema } from '../../../lib/validation';
import { TaskForm } from '../TaskForm';
import type { Task } from '../../../types';
import { ZodError } from 'zod';

const mockAddTask = vi.fn();
const mockEditTask = vi.fn();
const mockOnCancel = vi.fn();

const baseTask: Task = {
  id: 'task-1',
  title: 'Buy milk',
  description: 'Pick up from store',
  dueDate: '2026-12-25',
  priority: 'high',
  status: 'active',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

const renderForm = (initialTask?: Task) => {
  mockAddTask.mockClear();
  mockEditTask.mockClear();
  mockOnCancel.mockClear();
  render(
    <TaskContext.Provider
      value={{
        tasks: [],
        filter: 'all',
        loading: false,
        error: null,
        addTask: mockAddTask,
        toggleTask: vi.fn(),
        deleteTask: vi.fn(),
        editTask: mockEditTask,
        setFilter: vi.fn(),
      }}
    >
      <TaskForm task={initialTask} onCancel={mockOnCancel} />
    </TaskContext.Provider>
  );
};

const submitButton = () =>
  screen.getByRole('button', { name: /create task|save changes/i });

describe('TaskForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  describe('creation mode', () => {
    it('submits a valid task', async () => {
      const user = userEvent.setup();
      renderForm();
      await user.type(screen.getByLabelText('Title'), 'Buy groceries');
      await user.selectOptions(screen.getByLabelText('Priority'), 'medium');
      await user.click(submitButton());
      expect(mockAddTask).toHaveBeenCalledWith({
        title: 'Buy groceries',
        description: '',
        dueDate: null,
        priority: 'medium',
      });
      expect(mockEditTask).not.toHaveBeenCalled();
    });

    it('submits with all fields', async () => {
      const user = userEvent.setup();
      renderForm();
      await user.type(screen.getByLabelText('Title'), 'Write docs');
      await user.type(screen.getByLabelText('Description'), 'Document the API');
      await user.type(screen.getByLabelText('Due date'), '2026-12-31');
      await user.selectOptions(screen.getByLabelText('Priority'), 'high');
      await user.click(submitButton());
      expect(mockAddTask).toHaveBeenCalledWith({
        title: 'Write docs',
        description: 'Document the API',
        dueDate: '2026-12-31',
        priority: 'high',
      });
    });

    it('rejects an empty title', async () => {
      const user = userEvent.setup();
      renderForm();
      await user.clear(screen.getByLabelText('Title'));
      await user.click(submitButton());
      expect(mockAddTask).not.toHaveBeenCalled();
      expect(screen.getByText(/title is required/i)).toBeInTheDocument();
    });

    it('rejects a title longer than 100 characters', async () => {
      const user = userEvent.setup();
      renderForm();
      await user.type(screen.getByLabelText('Title'), 'a'.repeat(101));
      await user.click(submitButton());
      expect(mockAddTask).not.toHaveBeenCalled();
      expect(
        screen.getByText(/title must be 100 characters or fewer/i)
      ).toBeInTheDocument();
    });

    it('rejects a description longer than 500 characters', async () => {
      const user = userEvent.setup();
      renderForm();
      await user.type(screen.getByLabelText('Title'), 'Valid title');
      fireEvent.change(screen.getByLabelText('Description'), {
        target: { value: 'a'.repeat(501) },
      });
      await user.click(submitButton());
      expect(mockAddTask).not.toHaveBeenCalled();
      expect(
        screen.getByText(/description must be 500 characters or fewer/i)
      ).toBeInTheDocument();
    });

    it('accepts an empty due date', async () => {
      const user = userEvent.setup();
      renderForm();
      await user.type(screen.getByLabelText('Title'), 'Valid title');
      await user.click(submitButton());
      expect(mockAddTask).toHaveBeenCalledWith(
        expect.objectContaining({ title: 'Valid title', dueDate: null })
      );
    });

    it('accepts all priority values', async () => {
      const user = userEvent.setup();
      for (const priority of ['low', 'medium', 'high']) {
        renderForm();
        await user.type(screen.getByLabelText('Title'), 'Valid title');
        await user.selectOptions(screen.getByLabelText('Priority'), priority);
        await user.click(submitButton());
        expect(mockAddTask).toHaveBeenCalledWith(
          expect.objectContaining({ priority })
        );
        cleanup();
      }
    });
  });

  describe('editing mode', () => {
    it('pre-fills the form with the existing task', () => {
      renderForm(baseTask);
      expect(screen.getByLabelText('Title')).toHaveValue('Buy milk');
      expect(screen.getByLabelText('Description')).toHaveValue(
        'Pick up from store'
      );
      expect(screen.getByLabelText('Due date')).toHaveValue('2026-12-25');
      expect(screen.getByLabelText('Priority')).toHaveValue('high');
    });

    it('calls editTask with the task id and updated fields', async () => {
      const user = userEvent.setup();
      renderForm(baseTask);
      await user.clear(screen.getByLabelText('Title'));
      await user.type(screen.getByLabelText('Title'), 'Buy bread');
      await user.click(screen.getByRole('button', { name: /save changes/i }));
      expect(mockEditTask).toHaveBeenCalledWith('task-1', {
        title: 'Buy bread',
        description: 'Pick up from store',
        dueDate: '2026-12-25',
        priority: 'high',
      });
      expect(mockAddTask).not.toHaveBeenCalled();
    });

    it('rejects invalid edits', async () => {
      const user = userEvent.setup();
      renderForm(baseTask);
      await user.clear(screen.getByLabelText('Title'));
      await user.click(screen.getByRole('button', { name: /save changes/i }));
      expect(mockEditTask).not.toHaveBeenCalled();
      expect(screen.getByText(/title is required/i)).toBeInTheDocument();
    });

    it('shows a cancel button in edit mode', () => {
      renderForm(baseTask);
      expect(
        screen.getByRole('button', { name: /cancel/i })
      ).toBeInTheDocument();
    });

    it('calls onCancel when cancel is clicked', async () => {
      const user = userEvent.setup();
      renderForm(baseTask);
      await user.click(screen.getByRole('button', { name: /cancel/i }));
      expect(mockOnCancel).toHaveBeenCalled();
    });
  });

  describe('validation schema', () => {
    it('rejects an invalid due date at the schema level', () => {
      const result = taskFormSchema.safeParse({
        title: 'Valid title',
        dueDate: 'not-a-date',
        priority: 'medium',
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        const zodError = result.error as ZodError<unknown>;
        expect(zodError.issues.some((e) => e.path.includes('dueDate'))).toBe(
          true
        );
      }
    });

    it('accepts a valid due date at the schema level', () => {
      const result = taskFormSchema.safeParse({
        title: 'Valid title',
        dueDate: '2026-12-31',
        priority: 'medium',
      });
      expect(result.success).toBe(true);
    });
  });

  describe('validation error messages', () => {
    it('shows title required error when submitting empty', async () => {
      const user = userEvent.setup();
      renderForm();
      await user.click(submitButton());
      expect(screen.getByText(/title is required/i)).toBeInTheDocument();
    });
  });
});
