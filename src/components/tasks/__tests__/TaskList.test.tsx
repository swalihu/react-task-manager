import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import TaskContext from '../../../contexts/TaskContext';
import { TaskList } from '../TaskList';
import type { Task } from '../../../types';

const taskA: Task = {
  id: 'task-a',
  title: 'Task A',
  description: '',
  dueDate: null,
  priority: 'low',
  status: 'active',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

const taskB: Task = {
  id: 'task-b',
  title: 'Task B',
  description: 'Second task',
  dueDate: '2026-12-31',
  priority: 'high',
  status: 'completed',
  createdAt: '2026-01-02T00:00:00.000Z',
  updatedAt: '2026-01-02T00:00:00.000Z',
};

const renderList = (tasks: Task[] = [taskA, taskB]) => {
  render(
    <TaskContext.Provider
      value={{
        tasks,
        filter: 'all',
        loading: false,
        error: null,
        addTask: vi.fn(),
        toggleTask: vi.fn(),
        deleteTask: vi.fn(),
        editTask: vi.fn(),
        setFilter: vi.fn(),
      }}
    >
      <TaskList tasks={tasks} />
    </TaskContext.Provider>
  );
};

describe('TaskList', () => {
  it('renders all tasks', () => {
    renderList();
    expect(screen.getByText('Task A')).toBeInTheDocument();
    expect(screen.getByText('Task B')).toBeInTheDocument();
  });

  it('renders each task with its priority', () => {
    renderList();
    expect(screen.getByText('low')).toBeInTheDocument();
    expect(screen.getByText('high')).toBeInTheDocument();
  });

  it('renders task descriptions', () => {
    renderList();
    expect(screen.getByText('Second task')).toBeInTheDocument();
  });

  it('shows an empty state when there are no tasks', () => {
    renderList([]);
    expect(screen.getByText(/No tasks yet/i)).toBeInTheDocument();
  });

  it('does not render TaskItem rows when the list is empty', () => {
    renderList([]);
    expect(screen.queryByText('Task A')).not.toBeInTheDocument();
    expect(screen.queryByText('Task B')).not.toBeInTheDocument();
  });

  it('shows a filter-specific empty message when no tasks match', () => {
    render(
      <TaskContext.Provider
        value={{
          tasks: [],
          filter: 'active',
          loading: false,
          error: null,
          addTask: vi.fn(),
          toggleTask: vi.fn(),
          deleteTask: vi.fn(),
          editTask: vi.fn(),
          setFilter: vi.fn(),
        }}
      >
        <TaskList tasks={[]} emptyMessage="No tasks match your filter." />
      </TaskContext.Provider>
    );
    expect(screen.getByText(/No tasks match your filter/i)).toBeInTheDocument();
  });

  it('does not render TaskItem rows when no tasks match the filter', () => {
    render(
      <TaskContext.Provider
        value={{
          tasks: [],
          filter: 'completed',
          loading: false,
          error: null,
          addTask: vi.fn(),
          toggleTask: vi.fn(),
          deleteTask: vi.fn(),
          editTask: vi.fn(),
          setFilter: vi.fn(),
        }}
      >
        <TaskList tasks={[]} emptyMessage="No tasks match your filter." />
      </TaskContext.Provider>
    );
    expect(screen.queryByText('Task A')).not.toBeInTheDocument();
    expect(screen.queryByText('Task B')).not.toBeInTheDocument();
  });
});
