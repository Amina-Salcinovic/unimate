import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks/use-theme';
import { Spacing, FontSize, Radius } from '@/constants/theme';

export default function AboutScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: theme.background, paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.text }]}>Unimate</Text>
        <Text style={[styles.subtitle, { color: theme.primary }]}>
          Student Task & Course Planner
        </Text>

        <Text style={[styles.body, { color: theme.text }]}>
          Unimate helps university students organize course assignments, track upcoming deadlines,
          manage priorities, and stay on top of their academic schedule in one clean workspace.
        </Text>

        <View style={[styles.infoBox, { borderTopColor: theme.border }]}>
          <Text style={[styles.infoLabel, { color: theme.muted }]}>Course</Text>
          <Text style={[styles.infoValue, { color: theme.text }]}>
            Cross-Platform Development (2026/2027)
          </Text>

          <Text style={[styles.infoLabel, { color: theme.muted, marginTop: Spacing.sm }]}>
            Version
          </Text>
          <Text style={[styles.infoValue, { color: theme.text }]}>1.0.0 (Expo SDK 58)</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: Spacing.md,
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
  },
  subtitle: {
    fontSize: FontSize.body,
    fontWeight: '600',
    marginTop: 2,
    marginBottom: Spacing.md,
  },
  body: {
    fontSize: FontSize.body,
    lineHeight: 22,
    marginBottom: Spacing.lg,
  },
  infoBox: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: Spacing.md,
  },
  infoLabel: {
    fontSize: FontSize.small,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  infoValue: {
    fontSize: FontSize.body,
    marginTop: 2,
  },
});