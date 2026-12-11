/*
  Unimate Navigator Tree:
  Root Stack (src/app/_layout.tsx)
  ├── (tabs) NativeTabs (src/app/(tabs)/_layout.tsx)
  │   ├── (tasks) Stack (src/app/(tabs)/(tasks)/_layout.tsx)
  │   │   ├── index          -> / (My Tasks)
  │   │   └── task/[id]      -> /task/[id] (Task Details)
  │   └── schedule Stack (src/app/(tabs)/schedule/_layout.tsx)
  │       └── index          -> /schedule (Class Schedule)
  ├── about                  -> /about (About Unimate)
  ├── new-task               -> /new-task (New Task - modal)
  └── +not-found             -> Unmatched routes
*/

import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTasksStore } from '@/store/tasks-store';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const headerOptions = useHeaderOptions();
  const load = useTasksStore((state) => state.load);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ title: 'About Unimate' }} />
        <Stack.Screen name="new-task" options={{ presentation: 'modal', title: 'New Task' }} />
        <Stack.Screen name = "edit-task/[id]" options={{presentation: 'modal', title: 'Edit Task' }} />
        <Stack.Screen name="+not-found" options={{ title: 'Not Found' }} />
      </Stack>
    </>
  );
}

