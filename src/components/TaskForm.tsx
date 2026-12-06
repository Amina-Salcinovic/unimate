import { FilterChip } from '@/components/FilterChip';
import FormField from '@/components/FormField';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import {
  emptyTaskForm,
  PRIORITIES,
  type TaskFormValues,
  validateTask,
} from '@/utils/task-form';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { useRef, useState } from 'react';
import {
  ActivityIndicator, 
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  type TextInputInstance,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type TaskFormProps = {
  initialValues?: TaskFormValues;
  submitLabel: string;
  onSubmit: (values: TaskFormValues) => Promise<void>;
};

export default function TaskForm({
  initialValues,
  submitLabel,
  onSubmit,
}: TaskFormProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();

  const [values, setValues] = useState<TaskFormValues>(
    () => initialValues ?? emptyTaskForm()
  );
  const [showErrors, setShowErrors] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false); 
  const [submitError, setSubmitError] = useState<string | null>(null); 

  const courseRef = useRef<TextInputInstance>(null);
  const dueDateRef = useRef<TextInputInstance>(null);
  const hoursRef = useRef<TextInputInstance>(null);

  function set<K extends keyof TaskFormValues>(key: K, value: TaskFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  const errors = validateTask(values);
  const visibleErrors = showErrors ? errors : {};
  const isValid = Object.keys(errors).length === 0;

  async function handleSave() {
    setShowErrors(true);
    setSubmitError(null);
    if (!isValid || isSubmitting) return;

    try {
      setIsSubmitting(true);
      await onSubmit(values);
    } catch {
      setSubmitError('Could not save task. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
      style={{ flex: 1, backgroundColor: theme.background }}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Spacing.lg + insets.bottom },
        ]}
      >
        <View style={styles.wrapper}>
          <FormField
            label="Task Title"
            placeholder="e.g. Lab 9 - Create & Edit Forms"
            value={values.title}
            onChangeText={(text) => set('title', text)}
            error={visibleErrors.title}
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
            error={visibleErrors.course}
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
            error={visibleErrors.dueDate}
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
            error={visibleErrors.estimatedHours}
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
            {visibleErrors.priority ? (
              <Text style={[styles.error, { color: theme.danger }]}>
                {visibleErrors.priority}
              </Text>
            ) : null}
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

          {submitError ? (
            <Text style={[styles.submitError, { color: theme.danger }]}>
              {submitError}
            </Text>
          ) : null}

          <Pressable
            onPress={handleSave}
            disabled={isSubmitting}
            accessibilityRole="button"
            accessibilityLabel={submitLabel}
            style={({ pressed }) => [
              styles.submitBtn,
              {
                backgroundColor: theme.primary,
                opacity: isSubmitting || pressed ? 0.8 : 1,
              },
            ]}
          >
            {isSubmitting ? (
              <ActivityIndicator color={theme.onPrimary} />
            ) : (
              <Text style={[styles.submitText, { color: theme.onPrimary }]}>
                {submitLabel}
              </Text>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  error: {
    fontSize: FontSize.small,
    marginTop: Spacing.xs,
  },
  submitError: {
    fontSize: FontSize.small,
    marginBottom: Spacing.sm,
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