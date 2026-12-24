import { useTaskFilter } from '../../hooks/useTaskFilter';

type FilterOption = {
  value: 'all' | 'active' | 'completed';
  label: string;
};

const FILTER_OPTIONS: FilterOption[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export function TaskFilter() {
  const { filter, setFilter } = useTaskFilter();

  return (
    <div className="flex gap-2 mb-4">
      {FILTER_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={filter === option.value}
          onClick={() => setFilter(option.value)}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
            filter === option.value
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
