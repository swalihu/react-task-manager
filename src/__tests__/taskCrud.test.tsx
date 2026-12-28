import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskProvider, useTasks } from '../contexts/TaskContext';
import { TaskFilter } from '../components/filters/TaskFilter';
import { TaskList } from '../components/tasks/TaskList';
import { TaskForm } from '../components/forms/TaskForm';
import { TaskSearch } from '../components/search/TaskSearch';

function Wrapper({ children }: { children: React.ReactNode }) {
  return <TaskProvider>{children}</TaskProvider>;
}

function TestHarness() {
  const { tasks } = useTasks();
  return (
    <div>
      <TaskSearch onSearch={vi.fn()} placeholder="Search tasks..." />
      <TaskFilter />
      <TaskForm />
      <TaskList
        tasks={tasks}
        emptyMessage={
          tasks.length === 0
            ? 'No tasks yet. Add one to get started.'
            : 'No tasks match your filter.'
        }
      />
    </div>
  );
}

function renderHarness() {
  return render(
    <Wrapper>
      <TestHarness />
    </Wrapper>
  );
}

const newTaskTitle = 'Integration test task';
const newTaskDescription = 'Created via integration test';

describe('Task CRUD integration', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    window.localStorage.removeItem('react-task-manager-tasks');
  });

  it('completes the full task lifecycle: create, toggle, delete', async () => {
    const user = userEvent.setup();
    renderHarness();

    // --- CREATE ---
    const titleInput = screen.getByLabelText('Title');
    await user.clear(titleInput);
    await user.type(titleInput, newTaskTitle);
    const descInput = screen.getByLabelText('Description');
    await user.clear(descInput);
    await user.type(descInput, newTaskDescription);
    await user.click(screen.getByRole('button', { name: /create task/i }));

    expect(screen.getByText(newTaskTitle)).toBeInTheDocument();
    expect(screen.getByText(newTaskDescription)).toBeInTheDocument();

    // Verify persistence in localStorage
    const stored = JSON.parse(
      window.localStorage.getItem('react-task-manager-tasks')!
    );
    expect(stored).toHaveLength(1);
    expect(stored[0].title).toBe(newTaskTitle);
    expect(stored[0].status).toBe('active');

    // --- TOGGLE COMPLETION ---
    await user.click(
      screen.getByRole('button', {
        name: /mark.*integration test task.*complete/i,
      })
    );
    expect(screen.getByText(newTaskTitle).closest('h3')).toHaveClass(
      'line-through'
    );

    // Verify persistence after toggle
    const storedAfterToggle = JSON.parse(
      window.localStorage.getItem('react-task-manager-tasks')!
    );
    expect(storedAfterToggle[0].status).toBe('completed');

    // --- DELETE ---
    await user.click(
      screen.getByRole('button', { name: /delete.*integration test task/i })
    );
    expect(screen.queryByText(newTaskTitle)).not.toBeInTheDocument();

    // Verify persistence after delete
    const storedAfterDelete = JSON.parse(
      window.localStorage.getItem('react-task-manager-tasks')!
    );
    expect(storedAfterDelete).toHaveLength(0);

    // Empty state after deletion
    expect(
      screen.getByText(/no tasks yet\. add one to get started/i)
    ).toBeInTheDocument();
  });

  it('edits a task via the edit form', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(
      'react-task-manager-tasks',
      JSON.stringify([
        {
          id: 'edit-me-123',
          title: 'Original title',
          description: 'Original description',
          dueDate: null,
          priority: 'low',
          status: 'active',
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:00.000Z',
        },
      ])
    );

    render(
      <Wrapper>
        <TaskForm
          task={{
            id: 'edit-me-123',
            title: 'Original title',
            description: 'Original description',
            dueDate: null,
            priority: 'low',
            status: 'active',
            createdAt: '2026-01-01T00:00:00.000Z',
            updatedAt: '2026-01-01T00:00:00.000Z',
          }}
        />
      </Wrapper>
    );

    const titleInput = screen.getByLabelText('Title');
    expect(titleInput).toHaveValue('Original title');

    await user.clear(titleInput);
    await user.type(titleInput, 'Edited title');
    await user.click(screen.getByRole('button', { name: /save changes/i }));

    const stored = JSON.parse(
      window.localStorage.getItem('react-task-manager-tasks')!
    );
    expect(stored).toHaveLength(1);
    expect(stored[0].title).toBe('Edited title');
  });

  it('creates multiple tasks and verifies they all persist', async () => {
    const user = userEvent.setup();
    renderHarness();

    const titles = ['Task alpha', 'Task beta', 'Task gamma'];
    for (const title of titles) {
      await user.clear(screen.getByLabelText('Title'));
      await user.type(screen.getByLabelText('Title'), title);
      await user.click(screen.getByRole('button', { name: /create task/i }));
    }

    for (const title of titles) {
      expect(screen.getByText(title)).toBeInTheDocument();
    }

    const stored = JSON.parse(
      window.localStorage.getItem('react-task-manager-tasks')!
    );
    expect(stored).toHaveLength(3);
    const storedTitles = stored.map((t: { title: string }) => t.title);
    expect(storedTitles.sort()).toEqual(titles.sort());

    const storedIds = stored.map((t: { id: string }) => t.id);
    expect(new Set(storedIds).size).toBe(3);
  });
});
