import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTasksStore } from '@/store/tasks-store';
import { useTheme } from '@/hooks/use-theme';
import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useShallow } from 'zustand/react/shallow';

const WEEKLY_CLASSES = [
  {
    id: 'c1',
    day: 'Tuesday',
    time: '14:00 – 18:00',
    course: 'Software Project Management (SPM)',
    room: 'Lecture & Lab',
  },
  {
    id: 'c2',
    day: 'Wednesday',
    time: '13:00 – 17:00',
    course: 'Software Quality Assurance (SQA)',
    room: 'Lecture & Lab',
  },
  {
    id: 'c3',
    day: 'Friday',
    time: '14:00 – 18:00',
    course: 'Cross-Platform Development',
    room: 'Lecture & Lab',
  },
];

export default function ScheduleScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  // const tasks = useTasksStore((s) => s.tasks);
  // const status = useTasksStore((s) => s.status);

  const { tasks, status } = useTasksStore(
  useShallow((s) => ({ tasks: s.tasks, status: s.status }))
);

  const nextTask = tasks.find((t) => !t.isCompleted) ?? tasks[0];

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: theme.background, paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <View style={styles.wrapper}>
        <Text style={[styles.heading, { color: theme.text }]}>Weekly Lectures</Text>
        <Text style={[styles.subheading, { color: theme.muted }]}>
          Academic Semester 2026/2027
        </Text>

        {nextTask ? (
          <View
            style={[
              styles.highlightCard,
              { backgroundColor: theme.card, borderColor: theme.primary },
            ]}
          >
            <Text style={[styles.highlightLabel, { color: theme.primary }]}>
              UPCOMING DEADLINE
            </Text>
            <Text style={[styles.highlightTitle, { color: theme.text }]}>{nextTask.title}</Text>
            <Text style={[styles.highlightMeta, { color: theme.muted }]}>
              {nextTask.course} • Due {nextTask.dueDate}
            </Text>
            <Link
              href={`/task/${nextTask.id}`}
              style={[styles.link, { color: theme.primary }]}
            >
              Open task details →
            </Link>
          </View>
        ) : null}

        {WEEKLY_CLASSES.map((item) => (
          <View
            key={item.id}
            style={[styles.classCard, { backgroundColor: theme.card, borderColor: theme.border }]}
          >
            <View style={styles.classHeader}>
              <Text style={[styles.dayBadge, { color: theme.primary }]}>{item.day}</Text>
              <Text style={[styles.timeText, { color: theme.muted }]}>{item.time}</Text>
            </View>
            <Text style={[styles.courseTitle, { color: theme.text }]}>{item.course}</Text>
            <Text style={[styles.roomText, { color: theme.muted }]}>{item.room}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: Spacing.md,
  },
  wrapper: {
    maxWidth: 600,
    width: '100%',
    alignSelf: 'center',
  },
  heading: {
    fontSize: FontSize.hero,
    fontWeight: 'bold',
  },
  subheading: {
    fontSize: FontSize.body,
    marginTop: 2,
    marginBottom: Spacing.md,
  },
  highlightCard: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    marginBottom: Spacing.lg,
  },
  highlightLabel: {
    fontSize: FontSize.small - 1,
    fontWeight: '700',
    marginBottom: 4,
  },
  highlightTitle: {
    fontSize: FontSize.title,
    fontWeight: '700',
  },
  highlightMeta: {
    fontSize: FontSize.small,
    marginTop: 2,
    marginBottom: Spacing.sm,
  },
  link: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  classCard: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    marginBottom: Spacing.sm,
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  dayBadge: {
    fontSize: FontSize.small,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  timeText: {
    fontSize: FontSize.small,
    fontWeight: '600',
  },
  courseTitle: {
    fontSize: FontSize.body,
    fontWeight: '700',
    marginBottom: 2,
  },
  roomText: {
    fontSize: FontSize.small,
  },
});