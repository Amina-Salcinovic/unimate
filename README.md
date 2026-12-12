# Unimate

**Unimate** is a cross-platform mobile application built with React Native and Expo, designed to help university students track tasks, manage course deadlines, and stay organized.

Developed as part of the **Cross-Platform Development** course.

## Features
- **Task List & Summary Overview:** Virtualized `FlatList` displaying academic tasks alongside a summary row with live counts (`Total`, `Pending`, `High`).
- **Light & Dark Mode:** Automatic theme switching synced with device settings using a shared design token system.
- **Responsive Layout:** Adapts seamlessly across phone, tablet, and web screen widths (`1`, `2`, or `3` columns).
- **Filtering & Sorting:** Interactive chips to filter tasks by status/priority and sort by due date or priority.
- **Async States & Refresh:** Simulated API loading states, error handling with retry support, empty state views, and pull-to-refresh.
- **Touch Interaction & Accessibility:** Long-press gesture with confirmation alert to delete tasks, complete with screen reader labels and hints.
- **Priority & Status Indicators:** Color-coded priority badges (`High`, `Medium`, `Low`) and clear completion tracking.
- **List-to-Detail Navigation:** Dynamic task details screen (`/task/[id]`), About screen, themed Stack headers, and custom not-found route handling via Expo Router.
- **Global State Management:** Shared task list and async loading state powered by Zustand across all tabs, detail screens, and modals.

## Tech Stack
- **Framework:** React Native (Expo SDK 58)
- **Navigation:** Expo Router
- **State Management:** Zustand
- **Language:** TypeScript
- **Styling:** React Native `StyleSheet` & Custom Theme Tokens

## Project Structure
```text
src/
├── app/
│   ├── (tabs)/
│   │   ├── (tasks)/
│   │   │   ├── task/
│   │   │   │   └── [id].tsx
│   │   │   ├── _layout.tsx
│   │   │   └── index.tsx
│   │   ├── schedule/
│   │   │   ├── _layout.tsx
│   │   │   └── index.tsx
│   │   └── _layout.tsx
│   ├── +not-found.tsx
│   ├── _layout.tsx
│   ├── about.tsx
│   └── new-task.tsx
├── components/
│   ├── EmptyState.tsx
│   ├── FilterChip.tsx
│   ├── TaskCard.tsx
│   └── TaskDetails.tsx
├── constants/
│   └── theme.ts
├── data/
│   ├── api.ts
│   └── tasks.ts
├── hooks/
│    ├── use-header-options.ts
│   └── use-theme.ts
└── types.ts 
```

## Task Form Specification

| Field | Input Type | Keyboard | Validation Rule |
| :--- | :--- | :--- | :--- |
| **Title** | Text (`FormField`) | `default` (`autoCapitalize="sentences"`) | Required, trimmed, max 60 characters |
| **Course** | Text (`FormField`) | `default` (`autoCapitalize="words"`) | Required, trimmed, max 50 characters |
| **Due Date** | Text (`FormField`) | `numbers-and-punctuation` | Valid date in `YYYY-MM-DD` format, not in the past |
| **Estimated Hours** | Number (`FormField`) | `decimal-pad` | Required, number `> 0` (accepts `,` and `.`) |
| **Priority** | Choice (`FilterChip`) | Touch (chips) | Required (`High`, `Medium`, or `Low`), starts unselected |
| **Add Description** | Switch + Multiline text | `default` | Optional toggle; reveals multiline `description` input |

## Screenshots

### Tasks Tab
![Tasks Tab](screenshots/tasks.jpeg)

### Schedule Tab
![Schedule Tab](screenshots/schedule.jpeg)


## State Management (Lab 10)

| State | Who needs it | Where it lives |
| --- | --- | --- |
| Selected filter (`filter`) and sort option (`sortBy`) | Only the Tasks list | Local `useState` in Tasks list |
| `refreshing` (pull-to-refresh) | Only the Tasks list | Local `useState` in Tasks list |
| Form values, `showErrors`, `isSubmitting`, `submitError` | Only `TaskForm` | Local `useState` in `TaskForm` |
| `tasks` list | Tasks list, Task Details, Schedule tab, New/Edit modals | Global Zustand store (`useTasksStore`) |
| `status` (`'idle' \| 'loading' \| 'error' \| 'ready'`) | Every screen that reads tasks | Global Zustand store (`useTasksStore`) |
| Light / dark theme | Every screen | Device (`useColorScheme` / `useTheme`) |

> **Selector Note:** Returning a new object literal directly from a Zustand selector (e.g. `(s) => ({ tasks: s.tasks, status: s.status })`) triggers a `"Maximum update depth exceeded"` infinite re-render loop because `Object.is` treats each newly created object as changed. Using separate primitive/reference selectors or wrapping the object selector in `useShallow` prevents unnecessary re-renders.