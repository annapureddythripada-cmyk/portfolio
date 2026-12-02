import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  Clock3,
  LogOut,
  Menu,
  Plus,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { DeleteConfirmModal } from '../components/DeleteConfirmModal';
import { TaskModal } from '../components/TaskModal';
import { TaskRow } from '../components/TaskRow';
import { useAuth } from '../context/AuthContext';
import {
  createTask,
  deleteTask,
  fetchTasks,
  toggleTaskCompletion,
  updateTask,
} from '../services/taskService';
import type {
  Task,
  TaskFilter,
  TaskInput,
  TaskPriority,
  TaskSort,
  TaskStats,
} from '../types/task';

const FILTER_TABS: { value: TaskFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
];

const PRIORITY_FILTERS: { value: TaskPriority | 'all'; label: string }[] = [
  { value: 'all', label: 'All Priorities' },
  { value: 'high', label: 'High Priority' },
  { value: 'medium', label: 'Medium Priority' },
  { value: 'low', label: 'Low Priority' },
];

const PRIORITY_WEIGHT: Record<TaskPriority, number> = {
  high: 3,
  medium: 2,
  low: 1,
};

export function DashboardPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loadingTasks, setLoadingTasks] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<TaskFilter>('all');
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<TaskSort>('due_date');

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [togglingIds, setTogglingIds] = useState<Set<string>>(new Set());
  const [signingOut, setSigningOut] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const loadTasks = useCallback(async () => {
    if (!user?.id) return;
    setLoadingTasks(true);
    setError(null);
    try {
      const data = await fetchTasks(user.id);
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load your tasks.');
    } finally {
      setLoadingTasks(false);
    }
  }, [user?.id]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const stats: TaskStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => Boolean(t.completed)).length;
    const pending = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, pending, completionRate };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const visible = tasks.filter((task) => {
      const isCompleted = Boolean(task.completed);
      if (statusFilter === 'pending' && isCompleted) {
        return false;
      }
      if (statusFilter === 'completed' && !isCompleted) {
        return false;
      }
      const normalizedPriority = task.priority?.toLowerCase?.() ?? 'medium';
      if (priorityFilter !== 'all' && normalizedPriority !== priorityFilter) {
        return false;
      }
      if (query) {
        const hay = `${task.title} ${task.description ?? ''}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    return [...visible].sort((a, b) => {
      // Keep pending tasks ahead of completed tasks when viewing 'all'
      const aCompleted = Boolean(a.completed);
      const bCompleted = Boolean(b.completed);
      if (statusFilter === 'all' && aCompleted !== bCompleted) {
        return aCompleted ? 1 : -1;
      }

      if (sortBy === 'priority') {
        const aWeight = PRIORITY_WEIGHT[(a.priority?.toLowerCase?.() as TaskPriority)] ?? 2;
        const bWeight = PRIORITY_WEIGHT[(b.priority?.toLowerCase?.() as TaskPriority)] ?? 2;
        const diff = bWeight - aWeight;
        if (diff !== 0) return diff;
      }

      if (sortBy === 'due_date') {
        if (a.due_date && b.due_date) {
          const cmp = a.due_date.slice(0, 10).localeCompare(b.due_date.slice(0, 10));
          if (cmp !== 0) return cmp;
        } else if (a.due_date && !b.due_date) {
          return -1;
        } else if (!a.due_date && b.due_date) {
          return 1;
        }
      }

      return b.created_at.localeCompare(a.created_at);
    });
  }, [tasks, statusFilter, priorityFilter, searchQuery, sortBy]);

  const handleOpenCreateModal = () => {
    setActionError(null);
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const handleOpenEditModal = (task: Task) => {
    setActionError(null);
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleSaveTask = async (input: TaskInput) => {
    if (!user?.id) {
      throw new Error('You must be signed in to save tasks.');
    }
    setActionError(null);

    if (editingTask) {
      const updated = await updateTask(editingTask.id, user.id, input);
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } else {
      const created = await createTask(user.id, input);
      setTasks((prev) => [created, ...prev]);
    }
  };

  const handleToggleStatus = async (task: Task) => {
    if (!user?.id || togglingIds.has(task.id)) return;
    setActionError(null);

    setTogglingIds((prev) => new Set(prev).add(task.id));
    try {
      const updated = await toggleTaskCompletion(task.id, user.id, Boolean(task.completed));
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Unable to update task completion.');
    } finally {
      setTogglingIds((prev) => {
        const next = new Set(prev);
        next.delete(task.id);
        return next;
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!user?.id || !taskToDelete) return;
    setActionError(null);
    setDeleting(true);

    try {
      await deleteTask(taskToDelete.id, user.id);
      setTasks((prev) => prev.filter((t) => t.id !== taskToDelete.id));
      setTaskToDelete(null);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Unable to delete task.');
      setTaskToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut();
      navigate('/login', { replace: true });
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Unable to sign out.');
      setSigningOut(false);
    }
  };

  const displayName =
    (user?.user_metadata?.full_name as string | undefined)?.trim() ||
    user?.email?.split('@')[0] ||
    'Student';

  const hasActiveFilters =
    statusFilter !== 'all' || priorityFilter !== 'all' || searchQuery.trim().length > 0;

  const currentViewLabel =
    statusFilter === 'all'
      ? 'All Tasks'
      : statusFilter === 'pending'
      ? 'Pending Tasks'
      : 'Completed Tasks';

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-[#EAE3F7] p-5">
      <div className="space-y-7">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6D4AFF] text-white">
              <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-[#1E1633] whitespace-nowrap">
              LavenderTask
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#6B6185] hover:bg-[#F5F1FD] lg:hidden cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav aria-label="Task status views" className="space-y-1">
          <p className="px-3 pb-1 text-xs font-semibold text-[#7C7199]">Views</p>
          {FILTER_TABS.map((tab) => {
            const count =
              tab.value === 'all'
                ? stats.total
                : tab.value === 'pending'
                ? stats.pending
                : stats.completed;
            const active = statusFilter === tab.value;

            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => {
                  setStatusFilter(tab.value);
                  setMobileNavOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F1ECFD] text-[#5B35E5]'
                    : 'text-[#4A3F66] hover:bg-[#FAF8FF] hover:text-[#1E1633]'
                }`}
              >
                <span className="whitespace-nowrap">{tab.label}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    active ? 'font-semibold text-[#5B35E5]' : 'text-[#7C7199]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="space-y-1">
          <p className="px-3 pb-1 text-xs font-semibold text-[#7C7199]">Priority Filter</p>
          {PRIORITY_FILTERS.map((item) => {
            const active = priorityFilter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => {
                  setPriorityFilter(item.value);
                  setMobileNavOpen(false);
                }}
                className={`flex w-full items-center rounded-xl px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F1ECFD] text-[#5B35E5]'
                    : 'text-[#4A3F66] hover:bg-[#FAF8FF] hover:text-[#1E1633]'
                }`}
              >
                <span className="whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-[#EFEAF8] pt-4">
        <div className="px-2 pb-3">
          <p className="truncate text-sm font-semibold text-[#1E1633]">{displayName}</p>
          <p className="truncate text-xs text-[#6B6185]">{user?.email}</p>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="flex w-full items-center gap-2 rounded-xl border border-[#E8E2F4] bg-white px-3 py-2.5 text-sm font-medium text-[#4A3F66] hover:bg-[#FAF8FF] hover:text-[#1E1633] transition-colors disabled:opacity-60 cursor-pointer"
        >
          <LogOut className="h-4 w-4 shrink-0 text-[#6B6185]" aria-hidden="true" />
          <span className="whitespace-nowrap">{signingOut ? 'Logging out...' : 'Log Out'}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F6FC] text-[#1E1633] lg:flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-40 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#1E1633]/35 backdrop-blur-[1px]"
            onClick={() => setMobileNavOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw]">{sidebarContent}</div>
        </div>
      )}

      {/* Main Content Viewport */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-[#EAE3F7] bg-white/95 backdrop-blur-sm">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8E2F4] bg-white text-[#4A3F66] hover:bg-[#FAF8FF] lg:hidden cursor-pointer"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#7C7199] truncate">
                  Workspace / {currentViewLabel}
                </p>
                <h1 className="font-display text-lg font-bold tracking-tight text-[#1E1633] truncate sm:text-xl">
                  Welcome, {displayName}
                </h1>
              </div>
            </div>

            <button
              type="button"
              onClick={handleOpenCreateModal}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#6D4AFF] px-4 text-sm font-semibold text-white hover:bg-[#5B35E5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>New Task</span>
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 space-y-6 px-5 py-6 sm:px-8 sm:py-8">
          {/* Summary KPI Row */}
          <section aria-label="Task summary" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#E8E2F4] bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#5E5475]">Total Tasks</span>
                <ClipboardList className="h-4 w-4 text-[#6D4AFF]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#1E1633]">
                {loadingTasks ? '—' : stats.total}
              </p>
              <p className="mt-1 text-xs text-[#7C7199]">
                {stats.total === 1 ? '1 item in your planner' : `${stats.total} items in your planner`}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E8E2F4] bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#5E5475]">Pending Tasks</span>
                <Clock3 className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#1E1633]">
                {loadingTasks ? '—' : stats.pending}
              </p>
              <p className="mt-1 text-xs text-[#7C7199]">Remaining to complete</p>
            </div>

            <div className="rounded-2xl border border-[#E8E2F4] bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#5E5475]">Completed Tasks</span>
                <CheckCircle2 className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
              </div>
              <div className="mt-2 flex items-baseline justify-between gap-2">
                <p className="font-mono text-3xl font-semibold tabular-nums text-[#1E1633]">
                  {loadingTasks ? '—' : stats.completed}
                </p>
                {!loadingTasks && (
                  <span className="font-mono text-xs font-medium tabular-nums text-[#5E5475]">
                    {stats.completionRate}% done
                  </span>
                )}
              </div>
              <div
                className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EFEAF8]"
                aria-hidden="true"
              >
                <div
                  className="h-full rounded-full bg-[#6D4AFF] transition-transform duration-200 origin-left"
                  style={{ width: `${stats.completionRate}%` }}
                />
              </div>
            </div>
          </section>

          {actionError && (
            <div
              role="alert"
              className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <span>{actionError}</span>
              <button
                type="button"
                onClick={() => setActionError(null)}
                className="text-xs font-semibold underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Task List Workspace */}
          <section className="rounded-2xl border border-[#E8E2F4] bg-white shadow-xs">
            {/* Toolbar */}
            <div className="flex flex-col gap-3 border-b border-[#EFEAF8] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div
                className="inline-flex items-center gap-1 self-start rounded-xl bg-[#F5F1FD] p-1"
                role="tablist"
                aria-label="Filter tasks by status"
              >
                {FILTER_TABS.map((tab) => {
                  const active = statusFilter === tab.value;
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setStatusFilter(tab.value)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-[#5B35E5] shadow-xs'
                          : 'text-[#5E5475] hover:text-[#1E1633]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-1 flex-col gap-2.5 sm:max-w-md sm:flex-row sm:items-center sm:justify-end">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B7EB0]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search tasks..."
                    aria-label="Search tasks"
                    className="h-10 w-full rounded-xl border border-[#E8E2F4] bg-[#FAF8FF] pl-9 pr-3 text-sm text-[#1E1633] placeholder:text-[#8B7EB0] focus:border-[#6D4AFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6D4AFF]/20"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <label className="sr-only" htmlFor="sort-tasks">
                    Sort tasks
                  </label>
                  <select
                    id="sort-tasks"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as TaskSort)}
                    className="h-10 flex-1 rounded-xl border border-[#E8E2F4] bg-white px-3 text-xs font-medium text-[#4A3F66] focus:border-[#6D4AFF] focus:outline-none focus:ring-2 focus:ring-[#6D4AFF]/20 cursor-pointer"
                  >
                    <option value="due_date">Sort: Due date</option>
                    <option value="priority">Sort: Priority</option>
                    <option value="created_at">Sort: Newest</option>
                  </select>

                  <button
                    type="button"
                    onClick={loadTasks}
                    disabled={loadingTasks}
                    aria-label="Refresh tasks"
                    title="Refresh tasks"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E8E2F4] bg-white text-[#5E5475] hover:bg-[#FAF8FF] hover:text-[#1E1633] transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <RefreshCw
                      className={`h-4 w-4 ${loadingTasks ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Content Area */}
            {loadingTasks ? (
              <ul className="divide-y divide-[#EFEAF8]" aria-label="Loading tasks">
                {[1, 2, 3, 4].map((skeleton) => (
                  <li key={skeleton} className="flex items-start gap-3.5 px-6 py-4">
                    <div className="mt-0.5 h-6 w-6 shrink-0 animate-pulse rounded-md bg-[#EFEAF8]" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-2/5 animate-pulse rounded bg-[#EFEAF8]" />
                      <div className="h-3 w-3/5 animate-pulse rounded bg-[#F5F1FD]" />
                    </div>
                  </li>
                ))}
              </ul>
            ) : error ? (
              <div className="px-6 py-12 text-center">
                <p className="mx-auto max-w-md text-sm font-medium text-red-700">{error}</p>
                <button
                  type="button"
                  onClick={loadTasks}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#DDD4F0] bg-white px-4 py-2 text-sm font-medium text-[#4A3F66] hover:bg-[#FAF8FF] transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  Retry
                </button>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="px-6 py-14 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1ECFD] text-[#6D4AFF]">
                  <ClipboardList className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-base font-semibold text-[#1E1633]">
                  {tasks.length === 0
                    ? 'No tasks in your planner yet'
                    : 'No tasks match your current view'}
                </h2>
                <p className="mx-auto mt-1.5 max-w-sm text-sm text-[#5E5475]">
                  {tasks.length === 0
                    ? 'Add your first assignment, lab, or study goal with a due date and priority level.'
                    : 'Try switching filters or clearing your search query to see other tasks.'}
                </p>
                <div className="mt-5 flex items-center justify-center gap-3">
                  {hasActiveFilters && tasks.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setStatusFilter('all');
                        setPriorityFilter('all');
                        setSearchQuery('');
                      }}
                      className="rounded-xl border border-[#DDD4F0] bg-white px-4 py-2.5 text-sm font-medium text-[#4A3F66] hover:bg-[#FAF8FF] transition-colors cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleOpenCreateModal}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#6D4AFF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5B35E5] transition-colors cursor-pointer"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    {tasks.length === 0 ? 'Add Your First Task' : 'New Task'}
                  </button>
                </div>
              </div>
            ) : (
              <ul className="divide-y divide-[#EFEAF8]">
                {filteredTasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    isToggling={togglingIds.has(task.id)}
                    onToggleStatus={handleToggleStatus}
                    onEdit={handleOpenEditModal}
                    onRequestDelete={setTaskToDelete}
                  />
                ))}
              </ul>
            )}
          </section>
        </main>
      </div>

      <TaskModal
        isOpen={isTaskModalOpen}
        editingTask={editingTask}
        onClose={() => {
          setIsTaskModalOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleSaveTask}
      />

      <DeleteConfirmModal
        task={taskToDelete}
        deleting={deleting}
        onCancel={() => setTaskToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
