import { describe, expect, it } from 'vitest';
import { useTaskSearch } from '../useTaskSearch';
import type { Task } from '../../types';

const taskA: Task = {
  id: 'task-a',
  title: 'Buy milk',
  description: '',
  dueDate: null,
  priority: 'low',
  status: 'active',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

const taskB: Task = {
  id: 'task-b',
  title: 'Write documentation',
  description: '',
  dueDate: null,
  priority: 'medium',
  status: 'completed',
  createdAt: '2026-01-02T00:00:00.000Z',
  updatedAt: '2026-01-02T00:00:00.000Z',
};

const taskC: Task = {
  id: 'task-c',
  title: 'Fix bug in login',
  description: '',
  dueDate: null,
  priority: 'high',
  status: 'active',
  createdAt: '2026-01-03T00:00:00.000Z',
  updatedAt: '2026-01-03T00:00:00.000Z',
};

const allTasks: Task[] = [taskA, taskB, taskC];

describe('useTaskSearch', () => {
  it('returns all tasks when search term is empty', () => {
    const result = useTaskSearch(allTasks, 'all', '');
    expect(result).toHaveLength(3);
  });

  it('returns all tasks when search term is whitespace only', () => {
    const result = useTaskSearch(allTasks, 'all', '   ');
    expect(result).toHaveLength(3);
  });

  it('filters tasks by title (case-insensitive)', () => {
    const result = useTaskSearch(allTasks, 'all', 'milk');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('task-a');
  });

  it('matches case-insensitively', () => {
    const resultUpper = useTaskSearch(allTasks, 'all', 'MILK');
    expect(resultUpper).toHaveLength(1);
    expect(resultUpper[0].id).toBe('task-a');

    const resultMixed = useTaskSearch(allTasks, 'all', 'MiLk');
    expect(resultMixed).toHaveLength(1);
    expect(resultMixed[0].id).toBe('task-a');
  });

  it('matches partial titles', () => {
    const result = useTaskSearch(allTasks, 'all', 'bug');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('task-c');
  });

  it('returns empty array when no tasks match', () => {
    const result = useTaskSearch(allTasks, 'all', 'nonexistent');
    expect(result).toHaveLength(0);
  });

  it('combines search with status filtering', () => {
    // Only active tasks that match 'milk'
    const result = useTaskSearch(allTasks, 'active', 'milk');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('task-a');

    // Completed tasks that match 'documentation'
    const result2 = useTaskSearch(allTasks, 'completed', 'documentation');
    expect(result2).toHaveLength(1);
    expect(result2[0].id).toBe('task-b');

    // Active tasks that don't match search term
    const result3 = useTaskSearch(allTasks, 'active', 'documentation');
    expect(result3).toHaveLength(0);
  });

  it('filters active tasks by search', () => {
    const result = useTaskSearch(allTasks, 'active', 'fix');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('task-c');
  });

  it('filters completed tasks by search', () => {
    const result = useTaskSearch(allTasks, 'completed', 'doc');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('task-b');
  });
});
