import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useCallback,
} from 'react';
import type { Task, CreateTaskInput } from '../types';
import type { TaskFilter } from '../reducers/taskReducer';
import {
  createTask as storageCreateTask,
  deleteTask as storageDeleteTask,
  getTasks as storageGetTasks,
  updateTask as storageUpdateTask,
} from '../services/taskStorage';
import { initialState, taskReducer } from '../reducers/taskReducer';

interface TaskContextValue {
  tasks: Task[];
  filter: TaskFilter;
  loading: boolean;
  error: string | null;
  addTask: (input: CreateTaskInput) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  editTask: (id: string, changes: Partial<Omit<Task, 'id'>>) => void;
  setFilter: (filter: TaskFilter) => void;
}

const TaskContext = createContext<TaskContextValue | undefined>(undefined);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  useEffect(() => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const tasks = storageGetTasks();
      // ADD_TASK prepends, so load in reverse to preserve storage order
      for (let i = tasks.length - 1; i >= 0; i--) {
        dispatch({ type: 'ADD_TASK', payload: tasks[i] });
      }
    } catch (err) {
      dispatch({
        type: 'SET_ERROR',
        payload: err instanceof Error ? err.message : 'Failed to load tasks',
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const addTask = useCallback((input: CreateTaskInput) => {
    try {
      const task = storageCreateTask(input);
      dispatch({ type: 'ADD_TASK', payload: task });
    } catch (err) {
      dispatch({
        type: 'SET_ERROR',
        payload: err instanceof Error ? err.message : 'Failed to create task',
      });
    }
  }, []);

  const toggleTask = useCallback(
    (id: string) => {
      try {
        const task = state.tasks.find((t) => t.id === id);
        if (!task) return;
        const nextStatus: 'active' | 'completed' =
          task.status === 'active' ? 'completed' : 'active';
        const updated = storageUpdateTask(id, { status: nextStatus });
        if (updated) {
          dispatch({ type: 'TOGGLE_TASK', payload: id });
        }
      } catch (err) {
        dispatch({
          type: 'SET_ERROR',
          payload: err instanceof Error ? err.message : 'Failed to toggle task',
        });
      }
    },
    [state.tasks]
  );

  const deleteTask = useCallback((id: string) => {
    try {
      storageDeleteTask(id);
      dispatch({ type: 'DELETE_TASK', payload: id });
    } catch (err) {
      dispatch({
        type: 'SET_ERROR',
        payload: err instanceof Error ? err.message : 'Failed to delete task',
      });
    }
  }, []);

  const editTask = useCallback(
    (id: string, changes: Partial<Omit<Task, 'id'>>) => {
      try {
        const updated = storageUpdateTask(id, changes);
        if (updated) {
          dispatch({ type: 'EDIT_TASK', payload: { id, changes } });
        }
      } catch (err) {
        dispatch({
          type: 'SET_ERROR',
          payload: err instanceof Error ? err.message : 'Failed to edit task',
        });
      }
    },
    []
  );

  const setFilter = useCallback((filter: TaskFilter) => {
    dispatch({ type: 'SET_FILTER', payload: filter });
  }, []);

  const value: TaskContextValue = {
    tasks: state.tasks,
    filter: state.filter,
    loading: state.loading,
    error: state.error,
    addTask,
    toggleTask,
    deleteTask,
    editTask,
    setFilter,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}

export default TaskContext;
