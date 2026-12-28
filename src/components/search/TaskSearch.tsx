import { useState, useCallback } from 'react';

interface TaskSearchProps {
  onSearch: (searchTerm: string) => void;
  placeholder?: string;
}

export function TaskSearch({
  onSearch,
  placeholder = 'Search tasks...',
}: TaskSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setSearchTerm(event.target.value);
      onSearch(event.target.value);
    },
    [onSearch]
  );

  return (
    <div className="mb-4">
      <label
        htmlFor="task-search"
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        Search tasks
      </label>
      <input
        id="task-search"
        type="search"
        value={searchTerm}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
        aria-label="Search tasks by title"
      />
    </div>
  );
}
