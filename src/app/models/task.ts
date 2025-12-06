export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'not started' | 'in progress' | 'completed';
  dueDate: string;
  priority: 'low' | 'normal' | 'high';
}
