import { FilterChip } from '@/components/FilterChip';
import FormField from '@/components/FormField';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { emptyTaskForm, PRIORITIES, type TaskFormValues } from '@/utils/task-form';
import { Stack, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, type TextInputInstance, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function NewTaskModal() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  const [values, setValues] = useState<TaskFormValues>(emptyTaskForm);

  const courseRef = useRef<TextInputInstance>(null);
  const dueDateRef = useRef<TextInputInstance>(null);
  const hoursRef = useRef<TextInputInstance>(null);

  function set<K extends keyof TaskFormValues>(key: K, value: TaskFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function handleSave() {
    console.log('Task form values:', values);
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: Spacing.lg + insets.bottom },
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

      <View style={styles.wrapper}>
        <FormField
          label="Task Title"
          placeholder="e.g. Lab 9 - Create & Edit Forms"
          value={values.title}
          onChangeText={(text) => set('title', text)}
          autoCapitalize="sentences"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => courseRef.current?.focus()}
        />

        <FormField
          ref={courseRef}
          label="Course"
          placeholder="e.g. Cross-Platform Development"
          value={values.course}
          onChangeText={(text) => set('course', text)}
          autoCapitalize="words"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => dueDateRef.current?.focus()}
        />

        <FormField
          ref={dueDateRef}
          label="Due Date (YYYY-MM-DD)"
          placeholder="e.g. 2026-12-15"
          value={values.dueDate}
          onChangeText={(text) => set('dueDate', text)}
          keyboardType="numbers-and-punctuation"
          maxLength={10}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => hoursRef.current?.focus()}
        />

        <FormField
          ref={hoursRef}
          label="Estimated Hours"
          placeholder="e.g. 1.5"
          value={values.estimatedHours}
          onChangeText={(text) => set('estimatedHours', text)}
          keyboardType="decimal-pad"
        />

        <View style={styles.section}>
          <Text style={[styles.label, { color: theme.text }]}>Priority</Text>
          <View style={styles.chips} accessibilityRole="radiogroup">
            {PRIORITIES.map((p) => (
              <FilterChip
                key={p}
                label={p}
                selected={values.priority === p}
                onPress={() => set('priority', p)}
              />
            ))}
          </View>
        </View>

        <View style={[styles.switchRow, { borderColor: theme.border }]}>
          <Text style={[styles.switchLabel, { color: theme.text }]}>
            Add task description
          </Text>
          <Switch
            value={values.hasDescription}
            onValueChange={(on) => set('hasDescription', on)}
            trackColor={{ true: theme.primary, false: theme.border }}
            accessibilityLabel="Add task description"
          />
        </View>

        {values.hasDescription ? (
          <FormField
            label="Description"
            placeholder="e.g. Implement controlled inputs and validation"
            value={values.description}
            onChangeText={(text) => set('description', text)}
            multiline
            numberOfLines={4}
            style={styles.multiline}
          />
        ) : null}

        <Pressable
          onPress={handleSave}
          accessibilityRole="button"
          accessibilityLabel="Save Task"
          style={({ pressed }) => [
            styles.submitBtn,
            { backgroundColor: theme.primary, opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <Text style={[styles.submitText, { color: theme.onPrimary }]}>
            Save Task
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    padding: Spacing.md,
  },
  wrapper: {
    maxWidth: 600,
    width: '100%',
    alignSelf: 'center',
  },
  section: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: FontSize.small,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  switchLabel: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  submitBtn: {
    minHeight: 50,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.sm,
  },
  submitText: {
    fontSize: FontSize.body,
    fontWeight: '700',
  },
});
