import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PRIORITY_META } from '../priority';

export default function TaskItem({ task, onToggle, onDelete }) {
  const meta = PRIORITY_META[task.priority];

  return (
    <View style={[styles.row, task.isCompleted && styles.rowCompleted]}>
      <Pressable
        style={styles.main}
        onPress={onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.isCompleted }}
      >
        <View style={[styles.checkbox, task.isCompleted && styles.checkboxChecked]}>
          {task.isCompleted && <Text style={styles.checkmark}>✓</Text>}
        </View>

        <View style={styles.text}>
          <Text
            style={[styles.title, task.isCompleted && styles.titleCompleted]}
            numberOfLines={2}
          >
            {task.title}
          </Text>
          <Text style={[styles.priority, { color: meta.color }]}>{meta.label}</Text>
        </View>
      </Pressable>

      <Pressable
        onPress={onDelete}
        style={styles.delete}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={`Delete ${task.title}`}
      >
        <Text style={styles.deleteIcon}>🗑</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  rowCompleted: { opacity: 0.55 },
  main: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#6200EE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checkboxChecked: { backgroundColor: '#6200EE' },
  checkmark: { color: '#fff', fontSize: 15, lineHeight: 18, fontWeight: '700' },
  text: { flex: 1 },
  title: { fontSize: 16, color: '#1a1a1a' },
  titleCompleted: { textDecorationLine: 'line-through', color: '#777' },
  priority: { fontSize: 12, fontWeight: '600', marginTop: 2 },
  delete: { paddingHorizontal: 6, paddingVertical: 4 },
  deleteIcon: { fontSize: 18 },
});
