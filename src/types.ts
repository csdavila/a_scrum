export interface Task {
  id: string;
  title: string;
  storyPoints: number;
  status: 'todo' | 'doing' | 'in-review' | 'in-testing' | 'done';
  completedAt?: string;
  startDate?: string;
  dueDate?: string;
}

export interface BoardData {
  username: string;
  tasks: Task[];
  sprintStart: string;
  sprintEnd: string;
}

export const COLUMNS = [
  { id: 'todo', title: 'To Do', color: '#6366f1' },
  { id: 'doing', title: 'Doing', color: '#f59e0b' },
  { id: 'in-review', title: 'In Review', color: '#ec4899' },
  { id: 'in-testing', title: 'In Testing', color: '#8b5cf6' },
  { id: 'done', title: 'Done', color: '#10b981' },
] as const;

export type ColumnId = typeof COLUMNS[number]['id'];
