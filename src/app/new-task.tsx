import TaskForm from '@/components/TaskForm';
import { useTasksStore } from '@/store/tasks-store';
import { useTheme } from '@/hooks/use-theme';
import { type TaskFormValues, toTaskData } from '@/utils/task-form';
import { Stack, useRouter } from 'expo-router';
import { Pressable, Text } from 'react-native';

export default function NewTaskModal() {
  const router = useRouter();
  const theme = useTheme();
  const addTask = useTasksStore((s) => s.addTask);

  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  async function handleCreate(values: TaskFormValues) {
    await addTask(toTaskData(values));
    close();
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'New Task',
          headerLeft: () => (
            <Pressable onPress={close} hitSlop={8} accessibilityRole="button">
              <Text style={{ color: theme.primary, fontSize: 16 }}>Cancel</Text>
            </Pressable>
          ),
        }}
      />
      <TaskForm submitLabel="Save Task" onSubmit={handleCreate} />
    </>
  );
}