import { type Priority } from '@/types';

export const PRIORITIES: Priority[] = ['high', 'medium', 'low'];

export type TaskFormValues = {
  title: string;
  course: string;
  dueDate: string;
  estimatedHours: string;
  priority: Priority | null;
  hasDescription: boolean;
  description: string;
};

export function today(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function emptyTaskForm(): TaskFormValues {
  return {
    title: '',
    course: '',
    dueDate: today(),
    estimatedHours: '',
    priority: null,
    hasDescription: false,
    description: '',
  };
}