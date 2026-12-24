import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import {
  createTask,
  deleteTask,
  generateTaskId,
  generateUniqueTaskId,
  getTaskById,
  getTasks,
  updateTask,
} from '../taskStorage';

const STORAGE_KEY = 'react-task-manager-tasks';

function clearStorage() {
  window.localStorage.removeItem(STORAGE_KEY);
}

function setStorage(tasks: unknown) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

beforeEach(() => {
  clearStorage();
  vi.restoreAllMocks();
});

afterEach(() => {
  clearStorage();
});

describe('taskStorage', () => {
  describe('generateTaskId', () => {
    it('generates unique IDs', () => {
      const ids = new Set<string>();
      for (let i = 0; i < 100; i++) {
        ids.add(generateTaskId());
      }
      expect(ids.size).toBe(100);
    });

    it('returns a non-empty string', () => {
      expect(typeof generateTaskId()).toBe('string');
      expect(generateTaskId().length).toBeGreaterThan(0);
    });
  });

  describe('CRUD', () => {
    it('creates a task', () => {
      const task = createTask({ title: 'Buy milk' });

      expect(task.id).toBeDefined();
      expect(task.title).toBe('Buy milk');
      expect(task.status).toBe('active');
      expect(task.priority).toBe('medium');
      expect(task.createdAt).toBeDefined();
      expect(task.updatedAt).toBeDefined();

      const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY)!);
      expect(stored).toHaveLength(1);
      expect(stored[0].id).toBe(task.id);
    });

    it('applies provided input fields', () => {
      const task = createTask({
        title: 'Write docs',
        description: 'Document the API',
        dueDate: '2026-12-31',
        priority: 'high',
      });

      expect(task.description).toBe('Document the API');
      expect(task.dueDate).toBe('2026-12-31');
      expect(task.priority).toBe('high');
    });

    it('retrieves all tasks', () => {
      createTask({ title: 'Task A' });
      createTask({ title: 'Task B' });

      const tasks = getTasks();
      expect(tasks).toHaveLength(2);
      expect(tasks.map((t) => t.title)).toEqual(['Task A', 'Task B']);
    });

    it('retrieves a single task by id', () => {
      const created = createTask({ title: 'Find me' });
      const found = getTaskById(created.id);

      expect(found).toBeDefined();
      expect(found?.id).toBe(created.id);
      expect(found?.title).toBe('Find me');
    });

    it('returns undefined for a missing task id', () => {
      expect(getTaskById('does-not-exist')).toBeUndefined();
    });

    it('updates a task', () => {
      const created = createTask({ title: 'Original' });
      const updated = updateTask(created.id, {
        title: 'Updated',
        status: 'completed',
      });

      expect(updated).toBeDefined();
      expect(updated?.title).toBe('Updated');
      expect(updated?.status).toBe('completed');
      expect(updated?.id).toBe(created.id);
      expect(updated?.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);

      const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY)!);
      expect(stored[0].title).toBe('Updated');
      expect(stored[0].status).toBe('completed');
    });

    it('returns undefined when updating a missing task', () => {
      expect(updateTask('does-not-exist', { title: 'Nope' })).toBeUndefined();
    });

    it('deletes a task', () => {
      const created = createTask({ title: 'To be deleted' });
      const result = deleteTask(created.id);

      expect(result).toBe(true);
      expect(getTasks()).toHaveLength(0);
      expect(getTaskById(created.id)).toBeUndefined();
    });

    it('returns false when deleting a missing task', () => {
      expect(deleteTask('does-not-exist')).toBe(false);
    });

    it('persists data across reload simulation', () => {
      const created = createTask({ title: 'Persistent' });

      // Simulate page reload by creating a fresh read
      window.localStorage.removeItem(STORAGE_KEY);
      setStorage([created]);

      const tasks = getTasks();
      expect(tasks).toHaveLength(1);
      expect(tasks[0].title).toBe('Persistent');
    });
  });

  describe('duplicate ID handling', () => {
    it('generateUniqueTaskId returns an ID not in existingIds', () => {
      const existing = ['id-1', 'id-2', 'id-3'];
      const id = generateUniqueTaskId(existing);
      expect(existing).not.toContain(id);
      expect(typeof id).toBe('string');
      expect(id.length).toBeGreaterThan(0);
    });

    it('createTask produces unique IDs across multiple calls', () => {
      const ids = new Set<string>();
      for (let i = 0; i < 50; i++) {
        const task = createTask({ title: `Task ${i}` });
        ids.add(task.id);
      }
      expect(ids.size).toBe(50);
      expect(getTasks()).toHaveLength(50);
    });

    it('handles ID collisions by regenerating the ID', () => {
      const existingTask = createTask({ title: 'Existing' });
      const existingId = existingTask.id;

      // Force generateTaskId to return the existing ID on the first call,
      // then a real (different) UUID on subsequent calls.
      const realRandomUUID = crypto.randomUUID.bind(crypto);
      vi.spyOn(crypto, 'randomUUID').mockImplementationOnce(
        () => existingId as `${string}-${string}-${string}-${string}-${string}`
      );
      vi.spyOn(crypto, 'randomUUID').mockImplementation(realRandomUUID);

      // The collision should be detected and a new unique ID generated.
      const newTask = createTask({ title: 'New' });
      expect(newTask.id).not.toBe(existingId);
      expect(newTask.title).toBe('New');

      // Both tasks should persist with distinct IDs.
      const tasks = getTasks();
      expect(tasks).toHaveLength(2);
      const taskIds = tasks.map((t) => t.id);
      expect(new Set(taskIds).size).toBe(2);
    });

    it('does not persist duplicate IDs', () => {
      const first = createTask({ title: 'First' });
      const second = createTask({ title: 'Second' });

      expect(first.id).not.toBe(second.id);

      const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY)!);
      const storedIds = stored.map((t: { id: string }) => t.id);
      expect(new Set(storedIds).size).toBe(storedIds.length);
    });
  });

  describe('edge cases', () => {
    it('handles missing storage keys', () => {
      clearStorage();
      expect(getTasks()).toEqual([]);
      expect(createTask({ title: 'After clear' })).toBeDefined();
    });

    it('handles corrupted JSON safely', () => {
      window.localStorage.setItem(STORAGE_KEY, 'not-json-at-all');
      expect(getTasks()).toEqual([]);

      // App should keep working after corrupted data
      const task = createTask({ title: 'After corrupt' });
      expect(task).toBeDefined();
      expect(getTasks()).toHaveLength(1);
    });

    it('handles non-array stored data safely', () => {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ not: 'an array' })
      );
      expect(getTasks()).toEqual([]);
    });

    it('handles storage errors gracefully', () => {
      const setItemSpy = vi
        .spyOn(window.localStorage, 'setItem')
        .mockImplementation(() => {
          throw new Error('QuotaExceededError');
        });

      // createTask should not throw even when storage fails
      expect(() => createTask({ title: 'Storage full' })).not.toThrow();
      expect(setItemSpy).toHaveBeenCalled();

      const task = createTask({ title: 'Storage full' });
      expect(task).toBeDefined();
      expect(task.title).toBe('Storage full');
    });

    it('handles read errors gracefully', () => {
      const getItemSpy = vi
        .spyOn(window.localStorage, 'getItem')
        .mockImplementation(() => {
          throw new Error('Storage read error');
        });

      expect(getTasks()).toEqual([]);
      expect(getItemSpy).toHaveBeenCalled();
    });
  });
});
