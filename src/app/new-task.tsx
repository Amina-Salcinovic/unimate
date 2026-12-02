import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { Stack, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function NewTaskModal() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background, paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable onPress={close} hitSlop={8} accessibilityRole="button">
              <Text style={{ color: theme.primary, fontSize: 16 }}>Cancel</Text>
            </Pressable>
          ),
        }}
      />

      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.text }]}>Add New Task</Text>
        <Text style={[styles.subtitle, { color: theme.muted }]}>
          Create a task or assignment deadline for your university courses. The full interactive
          form will be added in Week 9.
        </Text>

        <Pressable
          onPress={close}
          style={[styles.doneButton, { backgroundColor: theme.primary }]}
          accessibilityRole="button"
        >
          <Text style={[styles.doneText, { color: theme.onPrimary }]}>Done</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.md,
    justifyContent: 'center',
  },
  card: {
    padding: Spacing.lg,
    borderRadius: Radius.md,
    borderWidth: 1,
    maxWidth: 600,
    width: '100%',
    alignSelf: 'center',
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: 'bold',
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSize.body,
    lineHeight: 22,
    marginBottom: Spacing.lg,
  },
  doneButton: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.pill,
    alignItems: 'center',
  },
  doneText: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
});