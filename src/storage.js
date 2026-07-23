import AsyncStorage from '@react-native-async-storage/async-storage';

import { priorityFromValue } from './priority';

const STORAGE_KEY = 'todolistapp.tasks.v1';

/** Incomplete first, then High -> Medium -> Low, then newest first. */
export function sortTasks(tasks) {
  return [...tasks].sort(
    (a, b) =>
      Number(a.isCompleted) - Number(b.isCompleted) ||
      a.priority - b.priority ||
      b.createdAt - a.createdAt
  );
}

export async function loadTasks() {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    // Storage is user-writable and survives upgrades, so normalise rather than
    // trusting whatever shape happens to be on disk.
    return sortTasks(
      parsed.map((task) => ({
        id: String(task.id),
        title: String(task.title ?? ''),
        priority: priorityFromValue(task.priority),
        isCompleted: Boolean(task.isCompleted),
        createdAt: Number(task.createdAt) || Date.now(),
      }))
    );
  } catch {
    return [];
  }
}

export async function saveTasks(tasks) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
