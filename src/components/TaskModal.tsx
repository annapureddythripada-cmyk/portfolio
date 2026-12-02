import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { Task, TaskInput, TaskPriority } from '../types/task';

interface TaskModalProps {
  isOpen: boolean;
  editingTask: Task | null;
  onClose: () => void;
  onSubmit: (input: TaskInput) => Promise<void>;
}

const PRIORITIES: { value: TaskPriority; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export function TaskModal({ isOpen, editingTask, onClose, onSubmit }: TaskModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description ?? '');
      setDueDate(editingTask.due_date ? editingTask.due_date.slice(0, 10) : '');
      const normalized = editingTask.priority?.toLowerCase?.();
      setPriority(
        normalized === 'low' || normalized === 'medium' || normalized === 'high'
          ? normalized
          : 'medium'
      );
    } else {
      setTitle('');
      setDescription('');
      setDueDate('');
      setPriority('medium');
    }
    setError(null);
    setSubmitting(false);
  }, [isOpen, editingTask]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, submitting, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('Please enter a task title.');
      return;
    }
    if (trimmedTitle.length > 200) {
      setError('Task title cannot exceed 200 characters.');
      return;
    }
    if (description.trim().length > 2000) {
      setError('Description cannot exceed 2000 characters.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        title: trimmedTitle,
        description: description.trim(),
        due_date: dueDate.trim() ? dueDate.trim() : null,
        priority,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save task. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1633]/40 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !submitting) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-lg rounded-2xl border border-[#E8E2F4] bg-white p-6 shadow-xl sm:p-7">
        <div className="flex items-center justify-between gap-4 border-b border-[#EFEAF8] pb-4">
          <h2 id="task-modal-title" className="font-display text-lg font-bold text-[#1E1633]">
            {editingTask ? 'Edit Task' : 'New Task'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#6B6185] hover:bg-[#F5F1FD] hover:text-[#1E1633] transition-colors disabled:opacity-50 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <div>
            <label htmlFor="task-title" className="block text-sm font-medium text-[#2D2248]">
              Title <span className="text-red-600">*</span>
            </label>
            <input
              id="task-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={200}
              placeholder="e.g., Submit CS201 Midterm Project"
              autoFocus
              required
              disabled={submitting}
              className="mt-1.5 w-full rounded-xl border border-[#DDD4F0] bg-white px-3.5 py-2.5 text-sm text-[#1E1633] placeholder:text-[#988EB2] focus:border-[#6D4AFF] focus:outline-none focus:ring-2 focus:ring-[#6D4AFF]/20 disabled:bg-[#F8F6FC]"
            />
          </div>

          <div>
            <label htmlFor="task-description" className="block text-sm font-medium text-[#2D2248]">
              Description
            </label>
            <textarea
              id="task-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={2000}
              placeholder="Add syllabus notes, chapters to review, or submission links..."
              disabled={submitting}
              className="mt-1.5 w-full rounded-xl border border-[#DDD4F0] bg-white px-3.5 py-2.5 text-sm text-[#1E1633] placeholder:text-[#988EB2] focus:border-[#6D4AFF] focus:outline-none focus:ring-2 focus:ring-[#6D4AFF]/20 disabled:bg-[#F8F6FC]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="task-due-date" className="block text-sm font-medium text-[#2D2248]">
                  Due Date
                </label>
                {dueDate && (
                  <button
                    type="button"
                    onClick={() => setDueDate('')}
                    className="text-xs font-medium text-[#6D4AFF] hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              <input
                id="task-due-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                disabled={submitting}
                className="mt-1.5 w-full rounded-xl border border-[#DDD4F0] bg-white px-3.5 py-2.5 font-mono text-sm text-[#1E1633] focus:border-[#6D4AFF] focus:outline-none focus:ring-2 focus:ring-[#6D4AFF]/20 disabled:bg-[#F8F6FC]"
              />
            </div>

            <div>
              <span className="block text-sm font-medium text-[#2D2248]">Priority</span>
              <div
                className="mt-1.5 grid grid-cols-3 gap-1 rounded-xl border border-[#E8E2F4] bg-[#F8F6FC] p-1"
                role="radiogroup"
                aria-label="Task priority"
              >
                {PRIORITIES.map((item) => {
                  const selected = priority === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      disabled={submitting}
                      onClick={() => setPriority(item.value)}
                      className={`rounded-lg px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        selected
                          ? 'bg-white text-[#5B35E5] shadow-xs ring-1 ring-[#DDD4F7]'
                          : 'text-[#6B6185] hover:text-[#1E1633]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-[#EFEAF8] pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-xl border border-[#DDD4F0] bg-white px-4 py-2.5 text-sm font-medium text-[#4A3F66] hover:bg-[#F8F6FC] transition-colors whitespace-nowrap disabled:opacity-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center rounded-xl bg-[#6D4AFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5B35E5] transition-colors whitespace-nowrap disabled:opacity-60 cursor-pointer"
            >
              {submitting ? 'Saving...' : editingTask ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
