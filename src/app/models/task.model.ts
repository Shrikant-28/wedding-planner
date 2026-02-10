export interface Task {
  id: number;
  title: string;
  assign: string;
  status: 'todo' | 'progress' | 'done';
  dueDate: string;
  category: 'venue' | 'catering' | 'decorations' | 'invitations' | 'attire' | 'photography' | 'other';
  priority: 'high' | 'medium' | 'low';
  notes: string;
}

export interface Category {
  key: string;
  label: string;
  emoji: string;
}

export interface ProgressInfo {
  completed: number;
  total: number;
  percentage: number;
}
