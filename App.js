import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import AddTaskModal from './src/components/AddTaskModal';
import Snackbar from './src/components/Snackbar';
import TaskItem from './src/components/TaskItem';
import { useTasks } from './src/useTasks';

export default function App() {
  const { tasks, isLoading, addTask, toggleTask, deleteTask, restoreTask, clearCompleted } =
    useTasks();

  const [isAdding, setIsAdding] = useState(false);
  const [snackbar, setSnackbar] = useState(null);

  const remaining = tasks.filter((task) => !task.isCompleted).length;
  const completedCount = tasks.length - remaining;

  const dismissSnackbar = useCallback(() => setSnackbar(null), []);

  function handleDelete(task) {
    deleteTask(task.id);
    setSnackbar({ message: 'Task deleted', actionLabel: 'UNDO', undo: () => restoreTask(task) });
  }

  function handleClearCompleted() {
    if (completedCount === 0) {
      setSnackbar({ message: 'No completed tasks to clear' });
      return;
    }
    const cleared = tasks.filter((task) => task.isCompleted);
    clearCompleted();
    setSnackbar({
      message: `Cleared ${cleared.length} task${cleared.length === 1 ? '' : 's'}`,
      actionLabel: 'UNDO',
      undo: () => cleared.forEach(restoreTask),
    });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="#6200EE" />

      <View style={styles.appBar}>
        <View style={styles.appBarText}>
          <Text style={styles.appTitle}>To-Do List</Text>
          <Text style={styles.appSubtitle}>
            {remaining} remaining · {completedCount} done
          </Text>
        </View>
        <Pressable onPress={handleClearCompleted} hitSlop={8} style={styles.clearButton}>
          <Text style={styles.clearText}>Clear done</Text>
        </Pressable>
      </View>

      {isLoading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#6200EE" />
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(task) => task.id}
          contentContainerStyle={
            tasks.length === 0 ? styles.emptyContainer : styles.listContainer
          }
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onToggle={() => toggleTask(item.id)}
              onDelete={() => handleDelete(item)}
            />
          )}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>📝</Text>
              <Text style={styles.emptyTitle}>Nothing here yet</Text>
              <Text style={styles.emptyBody}>Tap the + button to add your first task.</Text>
            </View>
          }
        />
      )}

      <Pressable
        style={styles.fab}
        onPress={() => setIsAdding(true)}
        accessibilityRole="button"
        accessibilityLabel="Add task"
      >
        <Text style={styles.fabIcon}>+</Text>
      </Pressable>

      <AddTaskModal visible={isAdding} onDismiss={() => setIsAdding(false)} onSubmit={addTask} />

      <Snackbar
        message={snackbar?.message}
        actionLabel={snackbar?.actionLabel}
        onAction={() => {
          snackbar?.undo?.();
          dismissSnackbar();
        }}
        onDismiss={dismissSnackbar}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f4f4f8' },
  appBar: {
    backgroundColor: '#6200EE',
    paddingHorizontal: 20,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  appBarText: { flex: 1 },
  appTitle: { color: '#fff', fontSize: 22, fontWeight: '700' },
  appSubtitle: { color: '#e0d4ff', fontSize: 13, marginTop: 2 },
  clearButton: { paddingVertical: 6, paddingHorizontal: 10 },
  clearText: { color: '#fff', fontWeight: '600', fontSize: 13 },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  listContainer: { padding: 16, paddingBottom: 100 },
  emptyContainer: { flexGrow: 1, justifyContent: 'center' },
  empty: { alignItems: 'center', padding: 32 },
  emptyIcon: { fontSize: 44, marginBottom: 12 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#444' },
  emptyBody: { fontSize: 14, color: '#888', marginTop: 6, textAlign: 'center' },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 84,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#6200EE',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  fabIcon: { color: '#fff', fontSize: 32, lineHeight: 36, fontWeight: '300' },
});
