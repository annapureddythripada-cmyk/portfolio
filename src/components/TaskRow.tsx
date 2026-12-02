import { Check, Pencil, Trash2 } from 'lucide-react';
import type { Task, TaskPriority } from '../types/task';

interface TaskRowProps {
  task: Task;
  isToggling: boolean;
  onToggleStatus: (task: Task) => void;
  onEdit: (task: Task) => void;
  onRequestDelete: (task: Task) => void;
}

const PRIORITY_STYLES: Record<TaskPriority, { label: string; className: string }> = {
  high: { label: 'High priority', className: 'text-[#DC2626] font-semibold' },
  medium: { label: 'Medium priority', className: 'text-[#D97706] font-medium' },
  low: { label: 'Low priority', className: 'text-[#645A80] font-medium' },
};

function formatDueDate(dueDate: string | null, isCompleted: boolean): {
  text: string;
  tone: 'overdue' | 'today' | 'normal' | 'none';
} {
  if (!dueDate) {
    return { text: 'No due date', tone: 'none' };
  }

  const datePart = dueDate.slice(0, 10);
  const [year, month, day] = datePart.split('-').map(Number);
  if (!year || !month || !day) {
    return { text: dueDate, tone: 'normal' };
  }

  const due = new Date(year, month - 1, day);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.round((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  const formatted = due.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: due.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
  });

  if (!isCompleted && diffDays < 0) {
    return { text: `Overdue (${formatted})`, tone: 'overdue' };
  }
  if (!isCompleted && diffDays === 0) {
    return { text: `Due today (${formatted})`, tone: 'today' };
  }
  if (!isCompleted && diffDays === 1) {
    return { text: `Due tomorrow (${formatted})`, tone: 'normal' };
  }
  return { text: `Due ${formatted}`, tone: 'normal' };
}

export function TaskRow({
  task,
  isToggling,
  onToggleStatus,
  onEdit,
  onRequestDelete,
}: TaskRowProps) {
  const isCompleted = Boolean(task.completed);
  const normalizedPriority = (task.priority?.toLowerCase?.() ?? 'medium') as TaskPriority;
  const priorityMeta = PRIORITY_STYLES[normalizedPriority] ?? PRIORITY_STYLES.medium;
  const dueMeta = formatDueDate(task.due_date, isCompleted);

  return (
    <li className="group flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-[#FAF8FF] sm:flex-row sm:items-start sm:justify-between sm:gap-4 sm:px-6">
      <div className="flex min-w-0 flex-1 items-start gap-3.5">
        <button
          type="button"
          onClick={() => onToggleStatus(task)}
          disabled={isToggling}
          aria-label={
            isCompleted
              ? `Mark "${task.title}" as pending`
              : `Mark "${task.title}" as completed`
          }
          aria-pressed={isCompleted}
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF] ${
            isCompleted
              ? 'border-[#6D4AFF] bg-[#6D4AFF] text-white'
              : 'border-[#C6B8EE] bg-white text-transparent hover:border-[#6D4AFF]'
          }`}
        >
          <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
        </button>

        <div className="min-w-0 flex-1">
          <p
            className={`text-[15px] font-semibold leading-snug break-words ${
              isCompleted ? 'text-[#867BA2] line-through' : 'text-[#1E1633]'
            }`}
          >
            {task.title}
          </p>

          {task.description && (
            <p
              className={`mt-1 text-sm leading-relaxed break-words ${
                isCompleted ? 'text-[#9A90B5]' : 'text-[#5E5475]'
              }`}
            >
              {task.description}
            </p>
          )}

          {/* Unboxed metadata row with typographic separators (no pill badges) */}
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6B6185]">
            <span className={isCompleted ? 'text-[#867BA2] font-medium' : priorityMeta.className}>
              {priorityMeta.label}
            </span>
            <span aria-hidden="true">·</span>
            <span
              className={`font-mono tabular-nums ${
                dueMeta.tone === 'overdue'
                  ? 'font-medium text-[#DC2626]'
                  : dueMeta.tone === 'today'
                  ? 'font-medium text-[#D97706]'
                  : ''
              }`}
            >
              {dueMeta.text}
            </span>
            <span aria-hidden="true">·</span>
            <span className={isCompleted ? 'font-medium text-[#16A34A]' : 'text-[#6B6185]'}>
              {isCompleted ? 'Completed' : 'Pending'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-1.5 pl-9 sm:pl-0 shrink-0">
        <button
          type="button"
          onClick={() => onEdit(task)}
          aria-label={`Edit "${task.title}"`}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-[#544A6E] hover:bg-[#EFEAF8] hover:text-[#1E1633] transition-colors whitespace-nowrap cursor-pointer"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Edit</span>
        </button>
        <button
          type="button"
          onClick={() => onRequestDelete(task)}
          aria-label={`Delete "${task.title}"`}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-[#544A6E] hover:bg-red-50 hover:text-red-700 transition-colors whitespace-nowrap cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Delete</span>
        </button>
      </div>
    </li>
  );
}
