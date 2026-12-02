import { EmptyState } from '@/components/EmptyState';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { getTask } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TaskDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const task = getTask(id);

  if (!task) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: theme.background }]}>
        <Stack.Screen options={{ title: 'Task not found' }} />
        <EmptyState
          title="Task not found"
          message={`There is no task with id "${id}".`}
        />
        <Pressable
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          style={[styles.backButton, { backgroundColor: theme.primary }]}
        >
          <Text style={[styles.backButtonText, { color: theme.onPrimary }]}>Back to the list</Text>
        </Pressable>
      </View>
    );
  }

  const getPriorityColor = () => {
    switch (task.priority) {
      case 'high':
        return theme.danger;
      case 'medium':
        return theme.warning;
      case 'low':
        return theme.success;
      default:
        return theme.primary;
    }
  };

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: theme.background, paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <Stack.Screen options={{ title: task.title }} />

      <View style={styles.contentWrapper}>
        {/* Naslov i predmet */}
        <Text style={[styles.title, { color: theme.text }]}>{task.title}</Text>
        <Text style={[styles.course, { color: theme.primary }]}>{task.course}</Text>

        {/* Red sa ključnim informacijama (Task 6) */}
        <View style={styles.metaRow}>
          <View style={[styles.metaBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.metaLabel, { color: theme.muted }]}>Due Date</Text>
            <Text style={[styles.metaValue, { color: theme.text }]}>{task.dueDate}</Text>
          </View>

          <View style={[styles.metaBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.metaLabel, { color: theme.muted }]}>Priority</Text>
            <Text style={[styles.metaValue, { color: getPriorityColor() }]}>
              {task.priority.toUpperCase()}
            </Text>
          </View>

          <View style={[styles.metaBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.metaLabel, { color: theme.muted }]}>Status</Text>
            <Text
              style={[
                styles.metaValue,
                { color: task.isCompleted ? theme.success : theme.warning },
              ]}
            >
              {task.isCompleted ? 'Completed' : 'Pending'}
            </Text>
          </View>
        </View>

        {/* Sekcija za opis / bilješke */}
        <View style={[styles.notesCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.notesHeading, { color: theme.text }]}>Notes</Text>
          <Text
            style={[
              styles.notesText,
              { color: task.description ? theme.text : theme.muted },
            ]}
          >
            {task.description ? task.description : 'No notes for this task.'}
          </Text>
        </View>

        {/* Dugme za povratak koje radi i kod direktnog otvaranja linka (Task 7) */}
        <Pressable
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          style={[styles.backButton, { backgroundColor: theme.primary }]}
        >
          <Text style={[styles.backButtonText, { color: theme.onPrimary }]}>Back to the list</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  container: {
    flexGrow: 1,
    padding: Spacing.md,
  },
  contentWrapper: {
    maxWidth: 600,
    width: '100%',
    alignSelf: 'center',
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: 'bold',
    marginBottom: Spacing.xs,
  },
  course: {
    fontSize: FontSize.title,
    fontWeight: '600',
    marginBottom: Spacing.lg,
  },
  metaRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  metaBox: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  metaLabel: {
    fontSize: FontSize.small,
    marginBottom: 4,
  },
  metaValue: {
    fontSize: FontSize.body,
    fontWeight: '700',
  },
  notesCard: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    marginBottom: Spacing.xl,
  },
  notesHeading: {
    fontSize: FontSize.title,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  notesText: {
    fontSize: FontSize.body,
    lineHeight: 22,
  },
  backButton: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.pill,
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
});