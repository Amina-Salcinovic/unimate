import { type Priority, type Task } from '@/types';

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

export type TaskFormErrors = Partial<Record<keyof TaskFormValues, string>>;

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
// '1,5' and '1.5' are the same
export function parseHours(text: string): number {
  return Number(text.trim().replace(',', '.'));
}

export function isRealDate(text: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const [y, m, d] = text.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return (
    date.getFullYear() === y &&
    date.getMonth() === m - 1 &&
    date.getDate() === d
  );
}

export function validateTask(
  values: TaskFormValues,
  todayDate: string = today()
): TaskFormErrors {
  const errors: TaskFormErrors = {};
  const title = values.title.trim();
  const course = values.course.trim();
  const hours = parseHours(values.estimatedHours);

  if (!title) errors.title = 'Enter a task title.';
  else if (title.length > 60) errors.title = 'Use at most 60 characters.';

  if (!course) errors.course = 'Enter a course name.';
  else if (course.length > 50) errors.course = 'Use at most 50 characters.';

  if (!isRealDate(values.dueDate)) {
    errors.dueDate = 'Use the format YYYY-MM-DD.';
  } else if (values.dueDate < todayDate) {
    errors.dueDate = 'Due date cannot be in the past.';
  }

  if (!values.estimatedHours.trim()) {
    errors.estimatedHours = 'Enter estimated hours.';
  } else if (Number.isNaN(hours) || hours <= 0) {
    errors.estimatedHours = 'Enter a number above 0 (e.g. 1.5).';
  }

  if (!values.priority) {
    errors.priority = 'Choose a priority level.';
  }

  return errors;
}

export function toFormValues(task: Task): TaskFormValues {
  const desc = task.description ?? '';
  return {
    title: task.title,
    course: task.course,
    dueDate: task.dueDate,
    estimatedHours: task.estimatedHours != null ? String(task.estimatedHours) : '1',
    priority: task.priority,
    hasDescription: Boolean(desc.trim()),
    description: desc,
  };
}

export function toTaskData(
  values: TaskFormValues
): Omit<Task, 'id' | 'isCompleted'> {
  const description = values.description.trim();
  return {
    title: values.title.trim(),
    course: values.course.trim(),
    dueDate: values.dueDate,
    estimatedHours: parseHours(values.estimatedHours),
    priority: values.priority!,
    description: values.hasDescription && description ? description : undefined,
  };
}