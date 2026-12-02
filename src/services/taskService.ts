import { requireSupabase } from '../lib/supabase';
import type { Task, TaskInput, TaskUpdate } from '../types/task';

const TASK_COLUMNS =
  'id, user_id, title, description, due_date, priority, completed, created_at';

const VALID_PRIORITIES = new Set(['low', 'medium', 'high']);

function formatSupabaseError(error: { code?: string; message?: string }): Error {
  const code = error.code ?? '';
  const msg = error.message ?? 'An unexpected database error occurred.';
  const lower = msg.toLowerCase();

  if (code === '42P01' || msg.includes('relation "public.tasks" does not exist')) {
    return new Error(
      'The "tasks" table was not found in your Supabase database. Verify public.tasks exists in your Supabase project.'
    );
  }
  if (code === '42501' || lower.includes('row-level security')) {
    return new Error(
      'Permission denied. Please verify you are signed in and your tasks table RLS policies allow access.'
    );
  }
  if (code === 'PGRST116') {
    return new Error('Task not found or you do not have permission to modify it.');
  }
  if (lower.includes('jwt expired') || lower.includes('invalid jwt')) {
    return new Error('Your session has expired. Please sign in again.');
  }
  if (lower.includes('failed to fetch') || lower.includes('networkerror')) {
    return new Error('Unable to reach Supabase. Check your internet connection and project URL.');
  }
  return new Error(msg);
}

function validateTaskTitle(title: string): string {
  const trimmed = title.trim();
  if (!trimmed) {
    throw new Error('Task title is required.');
  }
  if (trimmed.length > 200) {
    throw new Error('Task title must be 200 characters or fewer.');
  }
  return trimmed;
}

function validateDescription(description: string): string {
  const trimmed = description.trim();
  if (trimmed.length > 2000) {
    throw new Error('Description must be 2000 characters or fewer.');
  }
  return trimmed;
}

function normalizeDueDate(dueDate: string | null): string | null {
  if (!dueDate || !dueDate.trim()) return null;
  const normalized = dueDate.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
    throw new Error('Due date must be a valid YYYY-MM-DD date.');
  }
  return normalized;
}

export async function fetchTasks(userId: string): Promise<Task[]> {
  if (!userId) {
    throw new Error('Authentication required to load tasks.');
  }

  const client = requireSupabase();
  const { data, error } = await client
    .from('tasks')
    .select(TASK_COLUMNS)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    throw formatSupabaseError(error);
  }

  return (data ?? []) as Task[];
}

export async function createTask(userId: string, input: TaskInput): Promise<Task> {
  if (!userId) {
    throw new Error('Authentication required to create a task.');
  }

  const title = validateTaskTitle(input.title);
  const description = validateDescription(input.description ?? '');
  const due_date = normalizeDueDate(input.due_date);

  if (!VALID_PRIORITIES.has(input.priority)) {
    throw new Error('Priority must be low, medium, or high.');
  }

  const client = requireSupabase();
  const { data, error } = await client
    .from('tasks')
    .insert({
      user_id: userId,
      title,
      description,
      due_date,
      priority: input.priority,
      completed: false,
    })
    .select(TASK_COLUMNS)
    .single();

  if (error) {
    throw formatSupabaseError(error);
  }

  return data as Task;
}

export async function updateTask(
  taskId: string,
  userId: string,
  updates: TaskUpdate
): Promise<Task> {
  if (!userId) {
    throw new Error('Authentication required to update a task.');
  }

  const payload: Record<string, string | boolean | null> = {};

  if (updates.title !== undefined) {
    payload.title = validateTaskTitle(updates.title);
  }
  if (updates.description !== undefined) {
    payload.description = validateDescription(updates.description);
  }
  if (updates.due_date !== undefined) {
    payload.due_date = normalizeDueDate(updates.due_date);
  }
  if (updates.priority !== undefined) {
    if (!VALID_PRIORITIES.has(updates.priority)) {
      throw new Error('Priority must be low, medium, or high.');
    }
    payload.priority = updates.priority;
  }
  if (updates.completed !== undefined) {
    if (typeof updates.completed !== 'boolean') {
      throw new Error('Invalid completion state.');
    }
    payload.completed = updates.completed;
  }

  if (Object.keys(payload).length === 0) {
    throw new Error('No changes provided to update.');
  }

  const client = requireSupabase();
  const { data, error } = await client
    .from('tasks')
    .update(payload)
    .eq('id', taskId)
    .eq('user_id', userId)
    .select(TASK_COLUMNS)
    .single();

  if (error) {
    throw formatSupabaseError(error);
  }

  return data as Task;
}

export async function toggleTaskCompletion(
  taskId: string,
  userId: string,
  currentCompleted: boolean
): Promise<Task> {
  return updateTask(taskId, userId, { completed: !currentCompleted });
}

export async function deleteTask(taskId: string, userId: string): Promise<void> {
  if (!userId) {
    throw new Error('Authentication required to delete a task.');
  }

  const client = requireSupabase();
  const { error } = await client
    .from('tasks')
    .delete()
    .eq('id', taskId)
    .eq('user_id', userId);

  if (error) {
    throw formatSupabaseError(error);
  }
}
