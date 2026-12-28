import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TaskSearch } from '../TaskSearch';

describe('TaskSearch', () => {
  it('renders a search input with placeholder', () => {
    render(<TaskSearch onSearch={vi.fn()} />);
    expect(screen.getByLabelText('Search tasks')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Search tasks...')).toBeInTheDocument();
  });

  it('calls onSearch with the input value on change', () => {
    const onSearch = vi.fn();
    render(<TaskSearch onSearch={onSearch} />);

    const input = screen.getByLabelText('Search tasks');
    fireEvent.change(input, { target: { value: 'milk' } });

    expect(onSearch).toHaveBeenCalledWith('milk');
  });

  it('calls onSearch with empty string when input is cleared', () => {
    const onSearch = vi.fn();
    render(<TaskSearch onSearch={onSearch} />);

    const input = screen.getByLabelText('Search tasks');
    fireEvent.change(input, { target: { value: 'milk' } });
    fireEvent.change(input, { target: { value: '' } });

    expect(onSearch).toHaveBeenLastCalledWith('');
  });

  it('accepts a custom placeholder', () => {
    render(<TaskSearch onSearch={vi.fn()} placeholder="Find a task..." />);
    expect(screen.getByPlaceholderText('Find a task...')).toBeInTheDocument();
  });
});
