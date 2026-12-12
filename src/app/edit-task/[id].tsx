import TaskForm from '@/components/TaskForm';
import { useTask, useTasksStore } from '@/store/tasks-store';
import { useTheme } from '@/hooks/use-theme';
import { type TaskFormValues, toFormValues, toTaskData } from '@/utils/task-form';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

export default function EditTaskModal() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();

  const status = useTasksStore((s) => s.status); // <--- DODANO
  const updateTask = useTasksStore((s) => s.updateTask); // <--- DODANO
  const task = useTask(id); // <--- PROMIJENJENO (umjesto getTask)

  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  async function handleUpdate(values: TaskFormValues) {
    if (!id) return;
    await updateTask(id, toTaskData(values));
    close();
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Edit Task',
          headerLeft: () => (
            <Pressable onPress={close} hitSlop={8} accessibilityRole="button">
              <Text style={{ color: theme.primary, fontSize: 16 }}>Cancel</Text>
            </Pressable>
          ),
        }}
      />

      { status === 'idle' || status === 'loading' ? ( // <--- DODANO (spinner dok se podaci učitavaju)
        <View style={[styles.center, { backgroundColor: theme.background }]}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      ) : !task ? (
        <View style={[styles.center, { backgroundColor: theme.background }]}>
          <Text style={{ color: theme.text }}>Task not found.</Text>
        </View>
      ) : (
        <TaskForm
          initialValues={toFormValues(task)}
          submitLabel="Save Changes"
          onSubmit={handleUpdate}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});