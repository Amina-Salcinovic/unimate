import * as api from '@/data/api';
import type { Task } from '@/types';
import { create } from 'zustand';

export type Status = 'idle' | 'loading' | 'error' | 'ready';
export type TaskInput = Omit<Task, 'id' | 'isCompleted'>;

type TasksState = {
  tasks: Task[];
  status: Status;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addTask: (data: TaskInput) => Promise<Task>;
  updateTask: (id: string, data: TaskInput) => Promise<Task>;
  deleteTask: (id: string) => void;
};

export const useTasksStore = create<TasksState>()((set, get) => ({
  tasks: [],
  status: 'idle',

  load: async () => {
    if (get().status === 'loading') return;
    set({ status: 'loading' });
    try {
      const tasks = await api.fetchTasks();
      set({ tasks, status: 'ready' });
    } catch {
      set({ status: 'error' });
    }
  },

  refresh: async () => {
    try {
      const tasks = await api.fetchTasks();
      set({ tasks, status: 'ready' });
    } catch {
      // Zadržavamo postojeću listu na ekranu ako osvježavanje ne uspije
    }
  },

  addTask: async (data) => {
    const newTask = await api.saveTask(data);
    set((state) => ({ tasks: [newTask, ...state.tasks] }));
    return newTask;
  },

  updateTask: async (id, data) => {
    const updated = await api.updateTask(id, data);
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? updated : t)),
    }));
    return updated;
  },

  deleteTask: (id) => {
    api.deleteTask(id);
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
    }));
  },
}));

export function useTask(id: string) {
  return useTasksStore((state) => state.tasks.find((t) => t.id === id));
}