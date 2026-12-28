import { createBrowserRouter } from 'react-router-dom';
import { Dashboard } from '../pages/Dashboard';
import { TaskDetail } from '../pages/TaskDetail';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Dashboard />,
  },
  {
    path: '/tasks/:taskId',
    element: <TaskDetail />,
  },
]);
