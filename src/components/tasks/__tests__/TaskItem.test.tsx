import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TaskContext from '../../../contexts/TaskContext';
import { TaskItem } from '../TaskItem';
import type { Task } from '../../../types';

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

const renderItem = (task: Task = baseTask) => {
  const toggleTask = vi.fn();
  const deleteTask = vi.fn();
  const utils = render(
    <TaskContext.Provider
      value={{
        tasks: [],
        filter: 'all',
        loading: false,
        error: null,
        addTask: vi.fn(),
        toggleTask,
        deleteTask,
        editTask: vi.fn(),
        setFilter: vi.fn(),
      }}
    >
      <TaskItem task={task} />
    </TaskContext.Provider>
  );
  return { ...utils, toggleTask, deleteTask };
};

describe('TaskItem', () => {
  it('renders the task title', () => {
    renderItem();
    expect(screen.getByText('Buy milk')).toBeInTheDocument();
  });

  it('renders the task description when present', () => {
    renderItem();
    expect(screen.getByText('Pick up from store')).toBeInTheDocument();
  });

  it('does not render a description when it is empty', () => {
    renderItem({ ...baseTask, description: '' });
    expect(screen.queryByText('Pick up from store')).not.toBeInTheDocument();
  });

  it('renders the priority badge', () => {
    renderItem();
    expect(screen.getByText('high')).toBeInTheDocument();
  });

  it('renders the due date', () => {
    renderItem();
    expect(screen.getByText(/2026/)).toBeInTheDocument();
  });

  it('applies completed styling when the task is completed', () => {
    const { container } = renderItem({ ...baseTask, status: 'completed' });
    const item = container.querySelector('li')!;
    expect(item).toHaveClass('opacity-75');
    expect(screen.getByText('Buy milk').closest('h3')).toHaveClass(
      'line-through'
    );
  });

  it('calls toggleTask when the completion button is clicked', () => {
    const { toggleTask } = renderItem();
    fireEvent.click(
      screen.getByRole('button', { name: /mark.*buy milk.*complete/i })
    );
    expect(toggleTask).toHaveBeenCalledWith('task-1');
  });

  it('calls deleteTask when the delete button is clicked', () => {
    const { deleteTask } = renderItem();
    fireEvent.click(screen.getByRole('button', { name: /delete.*buy milk/i }));
    expect(deleteTask).toHaveBeenCalledWith('task-1');
  });
});
