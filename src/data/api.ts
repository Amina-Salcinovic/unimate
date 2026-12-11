import type { Task } from '@/types';
import { tasks } from './tasks';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let taskList: Task[] = [...tasks];

export async function fetchTasks(options: { fail?: boolean } = {}): Promise<Task[]> {
  await wait(800);
  if (options.fail) {
    throw new Error('Could not load tasks');
  }
  return [...taskList];
}

export function getTask(id: string): Task | undefined {
  return taskList.find((task) => task.id === id);
}

export async function saveTask(
  data: Omit<Task, 'id' | 'isCompleted'>
): Promise<Task> {
  await wait(400);
  const newTask: Task = {
    ...data,
    id: String(Date.now()),
    isCompleted: false,
  };
  taskList = [newTask, ...taskList];
  return newTask;
}

export async function updateTask(
  id: string,
  data: Omit<Task, 'id' | 'isCompleted'>
): Promise<Task> {
  await wait(400);
  let updated: Task | undefined;
  taskList = taskList.map((task) => {
    if (task.id !== id) return task;
    updated = { ...task, ...data };
    return updated;
  });
  if (!updated) {
    throw new Error('Task not found');
  }
  return updated;
}

export async function deleteTask(id: string): Promise<void> {
  taskList = taskList.filter((task) => task.id !== id);
  await wait(300);
}