import { describe, expect, it } from 'vitest';
import type { Task } from '../../types';
import {
  taskReducer,
  initialState,
  getFilteredTasks,
  type TaskFilter,
} from '../taskReducer';

const baseTask: Task = {
  id: 'task-1',
  title: 'Buy milk',
  description: '',
  dueDate: null,
  priority: 'medium',
  status: 'active',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('taskReducer', () => {
  describe('initial state', () => {
    it('starts with empty tasks, all filter, not loading, no error', () => {
      expect(initialState).toEqual({
        tasks: [],
        filter: 'all',
        loading: false,
        error: null,
      });
    });
  });

  describe('ADD_TASK', () => {
    it('adds a task to the front of the list', () => {
      const nextTask: Task = {
        ...baseTask,
        id: 'task-2',
        title: 'Write docs',
      };
      const result = taskReducer(initialState, {
        type: 'ADD_TASK',
        payload: nextTask,
      });

      expect(result.tasks).toHaveLength(1);
      expect(result.tasks[0]).toEqual(nextTask);
    });

    it('clears any existing error', () => {
      const withError = { ...initialState, error: 'Something broke' };
      const result = taskReducer(withError, {
        type: 'ADD_TASK',
        payload: baseTask,
      });

      expect(result.error).toBeNull();
      expect(result.tasks).toHaveLength(1);
    });
  });

  describe('TOGGLE_TASK', () => {
    it('toggles an active task to completed', () => {
      const state = { ...initialState, tasks: [baseTask] };
      const result = taskReducer(state, {
        type: 'TOGGLE_TASK',
        payload: 'task-1',
      });

      expect(result.tasks[0].status).toBe('completed');
    });

    it('toggles a completed task to active', () => {
      const completed: Task = { ...baseTask, status: 'completed' };
      const state = { ...initialState, tasks: [completed] };
      const result = taskReducer(state, {
        type: 'TOGGLE_TASK',
        payload: 'task-1',
      });

      expect(result.tasks[0].status).toBe('active');
    });

    it('leaves other tasks unchanged', () => {
      const untouched: Task = { ...baseTask, id: 'task-other', title: 'Other' };
      const state = { ...initialState, tasks: [baseTask, untouched] };
      const result = taskReducer(state, {
        type: 'TOGGLE_TASK',
        payload: 'task-1',
      });

      expect(result.tasks[0].status).toBe('completed');
      expect(result.tasks[1].status).toBe('active');
      expect(result.tasks[1].title).toBe('Other');
    });

    it('does nothing when the task id does not exist', () => {
      const state = { ...initialState, tasks: [baseTask] };
      const result = taskReducer(state, {
        type: 'TOGGLE_TASK',
        payload: 'missing',
      });

      expect(result.tasks[0].status).toBe('active');
    });
  });

  describe('DELETE_TASK', () => {
    it('removes the matching task', () => {
      const other: Task = { ...baseTask, id: 'task-other', title: 'Other' };
      const state = { ...initialState, tasks: [baseTask, other] };
      const result = taskReducer(state, {
        type: 'DELETE_TASK',
        payload: 'task-1',
      });

      expect(result.tasks).toHaveLength(1);
      expect(result.tasks[0].id).toBe('task-other');
    });

    it('does nothing when the task id does not exist', () => {
      const state = { ...initialState, tasks: [baseTask] };
      const result = taskReducer(state, {
        type: 'DELETE_TASK',
        payload: 'missing',
      });

      expect(result.tasks).toHaveLength(1);
    });
  });

  describe('EDIT_TASK', () => {
    it('updates the matching task fields', () => {
      const state = { ...initialState, tasks: [baseTask] };
      const result = taskReducer(state, {
        type: 'EDIT_TASK',
        payload: {
          id: 'task-1',
          changes: { title: 'Buy bread', priority: 'high' },
        },
      });

      expect(result.tasks[0].title).toBe('Buy bread');
      expect(result.tasks[0].priority).toBe('high');
      expect(result.tasks[0].id).toBe('task-1');
      expect(result.tasks[0].updatedAt).not.toBe(baseTask.updatedAt);
    });

    it('does nothing when the task id does not exist', () => {
      const state = { ...initialState, tasks: [baseTask] };
      const result = taskReducer(state, {
        type: 'EDIT_TASK',
        payload: { id: 'missing', changes: { title: 'Nope' } },
      });

      expect(result.tasks[0].title).toBe('Buy milk');
    });
  });

  describe('SET_FILTER', () => {
    it('sets the filter', () => {
      const result = taskReducer(initialState, {
        type: 'SET_FILTER',
        payload: 'completed',
      });

      expect(result.filter).toBe('completed');
    });

    it('supports all filter values', () => {
      const filters: TaskFilter[] = ['all', 'active', 'completed'];
      filters.forEach((filter) => {
        const result = taskReducer(initialState, {
          type: 'SET_FILTER',
          payload: filter,
        });
        expect(result.filter).toBe(filter);
      });
    });
  });

  describe('SET_LOADING', () => {
    it('sets and clears loading state', () => {
      const loading = taskReducer(initialState, {
        type: 'SET_LOADING',
        payload: true,
      });
      expect(loading.loading).toBe(true);

      const notLoading = taskReducer(loading, {
        type: 'SET_LOADING',
        payload: false,
      });
      expect(notLoading.loading).toBe(false);
    });
  });

  describe('SET_ERROR', () => {
    it('sets an error message', () => {
      const result = taskReducer(initialState, {
        type: 'SET_ERROR',
        payload: 'Something broke',
      });

      expect(result.error).toBe('Something broke');
      expect(result.loading).toBe(false);
    });

    it('clears the error when payload is null', () => {
      const withError = { ...initialState, error: 'Something broke' };
      const result = taskReducer(withError, {
        type: 'SET_ERROR',
        payload: null,
      });

      expect(result.error).toBeNull();
    });
  });

  describe('unsupported actions', () => {
    it('returns state unchanged for unknown action types', () => {
      const result = taskReducer(initialState, {
        type: 'NOT_A_REAL_ACTION',
      } as never);

      expect(result).toBe(initialState);
    });
  });

  describe('getFilteredTasks', () => {
    const tasks: Task[] = [
      { ...baseTask, id: 'task-1', title: 'Active 1', status: 'active' },
      { ...baseTask, id: 'task-2', title: 'Completed 1', status: 'completed' },
      { ...baseTask, id: 'task-3', title: 'Active 2', status: 'active' },
    ];

    it('returns all tasks for the all filter', () => {
      expect(getFilteredTasks(tasks, 'all')).toHaveLength(3);
    });

    it('returns only active tasks', () => {
      const filtered = getFilteredTasks(tasks, 'active');
      expect(filtered).toHaveLength(2);
      expect(filtered.every((t) => t.status === 'active')).toBe(true);
    });

    it('returns only completed tasks', () => {
      const filtered = getFilteredTasks(tasks, 'completed');
      expect(filtered).toHaveLength(1);
      expect(filtered[0].title).toBe('Completed 1');
    });

    it('returns an empty array when nothing matches', () => {
      const completedOnly: Task[] = [
        { ...baseTask, id: 'c1', status: 'completed' },
      ];
      expect(getFilteredTasks(completedOnly, 'active')).toEqual([]);
    });
  });
});
