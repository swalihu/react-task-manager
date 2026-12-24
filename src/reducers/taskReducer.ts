import type { Task } from '../types';

export type TaskFilter = 'all' | 'active' | 'completed';

export interface TaskState {
  tasks: Task[];
  filter: TaskFilter;
  loading: boolean;
  error: string | null;
}

export const initialState: TaskState = {
  tasks: [],
  filter: 'all',
  loading: false,
  error: null,
};

type TaskAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'TOGGLE_TASK'; payload: string }
  | { type: 'DELETE_TASK'; payload: string }
  | {
      type: 'EDIT_TASK';
      payload: { id: string; changes: Partial<Omit<Task, 'id'>> };
    }
  | { type: 'SET_FILTER'; payload: TaskFilter }
  | { type: 'SET_ERROR'; payload: string | null };

export function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };

    case 'ADD_TASK':
      return {
        ...state,
        tasks: [action.payload, ...state.tasks],
        error: null,
      };

    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? {
                ...task,
                status: task.status === 'active' ? 'completed' : 'active',
              }
            : task
        ),
        error: null,
      };

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
        error: null,
      };

    case 'EDIT_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? {
                ...task,
                ...action.payload.changes,
                id: task.id,
                updatedAt: new Date().toISOString(),
              }
            : task
        ),
        error: null,
      };

    case 'SET_FILTER':
      return { ...state, filter: action.payload };

    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };

    default:
      return state;
  }
}

export function getFilteredTasks(tasks: Task[], filter: TaskFilter): Task[] {
  switch (filter) {
    case 'active':
      return tasks.filter((task) => task.status === 'active');
    case 'completed':
      return tasks.filter((task) => task.status === 'completed');
    case 'all':
    default:
      return tasks;
  }
}
