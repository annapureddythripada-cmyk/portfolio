export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskFilter = 'all' | 'pending' | 'completed';
export type TaskSort = 'due_date' | 'priority' | 'created_at';

export interface Task {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  due_date: string | null;
  priority: TaskPriority;
  completed: boolean;
  created_at: string;
}

export interface TaskInput {
  title: string;
  description: string;
  due_date: string | null;
  priority: TaskPriority;
}

export interface TaskUpdate {
  title?: string;
  description?: string;
  due_date?: string | null;
  priority?: TaskPriority;
  completed?: boolean;
}

export interface TaskStats {
  total: number;
  completed: number;
  pending: number;
  completionRate: number;
}
