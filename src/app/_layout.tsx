import { useTheme } from '@/hooks/use-theme';
import { Link, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  const theme = useTheme();

  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.text,
          headerShadowVisible: false,
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: theme.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Unimate',
          headerRight: () => (
            <Link href="/about" style={{ color: theme.primary, fontSize: 16 }}>
                About
              </Link>
              ),
         }} />
          <Stack.Screen name="task/[id]" options={{ title: '' }} />
          <Stack.Screen name="about" options={{ title: 'About Unimate' }} />
      </Stack>
    </>
  );
}

