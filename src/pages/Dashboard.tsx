import { useState } from 'react';
import { TaskFilter } from '../components/filters/TaskFilter';
import { TaskList } from '../components/tasks/TaskList';
import { TaskForm } from '../components/forms/TaskForm';
import { TaskSearch } from '../components/search/TaskSearch';
import { useTaskFilter } from '../hooks/useTaskFilter';
import { useTaskSearch } from '../hooks/useTaskSearch';

export function Dashboard() {
  const { tasks: allTasks, filter } = useTaskFilter();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTasks = useTaskSearch(allTasks, filter, searchTerm);

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <TaskSearch
        onSearch={setSearchTerm}
        placeholder="Search tasks by title..."
      />
      <TaskFilter />
      <TaskForm />
      <TaskList
        tasks={filteredTasks}
        emptyMessage={
          filteredTasks.length === 0
            ? searchTerm
              ? 'No tasks match your search.'
              : filter === 'all'
                ? 'No tasks yet. Add one to get started.'
                : 'No tasks match your filter.'
            : ''
        }
      />
    </div>
  );
}
