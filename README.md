# To-Do List Manager (JavaScript — React Native / Expo)

A JavaScript port of the Kotlin `TodoListApp`, built with Expo so it runs from
VS Code with no JDK, Gradle, or Android Studio required.

## Running it

```bash
cd TodoListAppJS
npm install        # only the first time
npx expo start
```

Then pick a target:

| Target | How |
|---|---|
| **Browser** (fastest) | `npx expo start --web`, or press `w` |
| **Your phone** | Install *Expo Go*, scan the QR code (same Wi-Fi) |
| **Android emulator** | Press `a` (needs the Android SDK + an AVD) |

## Requirements coverage

| Requirement | Where it's implemented |
|---|---|
| Create tasks | **+** FAB → `src/components/AddTaskModal.js` |
| Set priorities | High / Medium / Low chips in the add dialog (`src/priority.js`) |
| Mark completed | Checkbox per row — strikethrough + dimmed, list re-sorts |

Extras carried over from the Kotlin version:

- **Persistence** — AsyncStorage, tasks survive app restart.
- **Delete with Undo** — delete button per row, snackbar restores it (4s).
- **Auto-sort** — incomplete first, then High → Medium → Low, then newest first.
- **Empty state** — shown when the list is empty.
- **Clear completed** — "Clear done" in the app bar, also undoable.
- Input validation — empty titles are rejected without closing the dialog.

## How it maps to the Kotlin app

| Kotlin | JavaScript |
|---|---|
| `MainActivity.kt` | `App.js` |
| `TaskViewModel.kt` | `src/useTasks.js` |
| `TaskDao` / `TaskDatabase` (Room) | `src/storage.js` (AsyncStorage) |
| `TaskAdapter.kt` + `item_task.xml` | `src/components/TaskItem.js` |
| `dialog_add_task.xml` | `src/components/AddTaskModal.js` |
| `Priority` enum + `colors.xml` | `src/priority.js` |

Sort order and priority colours match the original exactly.
| Requirement | Where it's implemented |
|---|---|
| Create tasks | **+** FAB → `src/components/AddTaskModal.js` |
| Set priorities | High / Medium / Low chips in the add dialog (`src/priority.js`) |
| Mark completed | Checkbox per row — strikethrough + dimmed, list re-sorts |

Extras carried over from the Kotlin version:

- **Persistence** — AsyncStorage, tasks survive app restart.
- **Delete with Undo** — delete button per row, snackbar restores it (4s).
- **Auto-sort** — incomplete first, then High → Medium → Low, then newest first.
- **Empty state** — shown when the list is empty.
- **Clear completed** — "Clear done" in the app bar, also undoable.
- Input validation — empty titles are rejected without closing the dialog.

## How it maps to the Kotlin app

| Kotlin | JavaScript |
|---|---|
| `MainActivity.kt` | `App.js` |
| `TaskViewModel.kt` | `src/useTasks.js` |
| `TaskDao` / `TaskDatabase` (Room) | `src/storage.js` (AsyncStorage) |
| `TaskAdapter.kt` + `item_task.xml` | `src/components/TaskItem.js` |
| `dialog_add_task.xml` | `src/components/AddTaskModal.js` |
| `Priority` enum + `colors.xml` | `src/priority.js` |

Sort order and priority colours match the original exactly.
