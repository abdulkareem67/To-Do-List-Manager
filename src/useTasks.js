import { useCallback, useEffect, useRef, useState } from 'react';

import { Priority } from './priority';
import { loadTasks, saveTasks, sortTasks } from './storage';

/**
 * Owns the task list and keeps it mirrored to storage — the rough equivalent of
 * TaskViewModel + TaskDao in the Kotlin app.
 */
export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const hasLoaded = useRef(false);

  useEffect(() => {
    let cancelled = false;

    loadTasks().then((loaded) => {
      if (cancelled) return;
      setTasks(loaded);
      hasLoaded.current = true;
      setIsLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    // Don't write back the empty initial state before the first read lands,
    // or we'd wipe the saved list on every cold start.
    if (!hasLoaded.current) return;
    saveTasks(tasks);
  }, [tasks]);

  const addTask = useCallback((title, priority = Priority.MEDIUM) => {
    const trimmed = title.trim();
    if (!trimmed) return false;

    setTasks((current) =>
      sortTasks([
        ...current,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          title: trimmed,
          priority,
          isCompleted: false,
          createdAt: Date.now(),
        },
      ])
    );
    return true;
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks((current) =>
      sortTasks(
        current.map((task) =>
          task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
        )
      )
    );
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  }, []);

  const restoreTask = useCallback((task) => {
    setTasks((current) => sortTasks([...current, task]));
  }, []);

  const clearCompleted = useCallback(() => {
    setTasks((current) => current.filter((task) => !task.isCompleted));
  }, []);

  return {
    tasks,
    isLoading,
    addTask,
    toggleTask,
    deleteTask,
    restoreTask,
    clearCompleted,
  };
}
