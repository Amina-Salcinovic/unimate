import { Spacing } from '@/constants/theme';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';
import { Link, Stack } from 'expo-router';
import { View } from 'react-native';

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function TasksLayout() {
  const headerOptions = useHeaderOptions();
  const theme = useTheme();
  const linkStyle = { color: theme.primary, fontSize: 16 };

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: 'Unimate',
          headerRight: () => (
            <View style={{ flexDirection: 'row', gap: Spacing.md }}>
              <Link href="/about" style={linkStyle}>
                About
              </Link>
              <Link href="/new-task" style={[linkStyle, { fontWeight: '600' }]}>
                Add
              </Link>
            </View>
          ),
        }}
      />
      <Stack.Screen name="task/[id]" options={{ title: '' }} />
    </Stack>
  );
}