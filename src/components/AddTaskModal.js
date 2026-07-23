import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { PRIORITY_META, PRIORITY_OPTIONS, Priority } from '../priority';

export default function AddTaskModal({ visible, onDismiss, onSubmit }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState(Priority.MEDIUM);
  const [error, setError] = useState('');

  function reset() {
    setTitle('');
    setPriority(Priority.MEDIUM);
    setError('');
  }

  function handleSubmit() {
    // Empty titles are rejected without closing the dialog.
    if (!title.trim()) {
      setError('Please enter a task title');
      return;
    }
    onSubmit(title, priority);
    reset();
    onDismiss();
  }

  function handleDismiss() {
    reset();
    onDismiss();
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleDismiss}>
      <Pressable style={styles.backdrop} onPress={handleDismiss}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          {/* Stop taps inside the card from dismissing via the backdrop. */}
          <Pressable style={styles.card} onPress={() => {}}>
            <Text style={styles.heading}>New task</Text>

            <TextInput
              style={[styles.input, !!error && styles.inputError]}
              placeholder="What needs doing?"
              placeholderTextColor="#9a9a9a"
              value={title}
              onChangeText={(text) => {
                setTitle(text);
                if (error) setError('');
              }}
              autoFocus
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />
            {!!error && <Text style={styles.error}>{error}</Text>}

            <Text style={styles.label}>Priority</Text>
            <View style={styles.priorityRow}>
              {PRIORITY_OPTIONS.map((option) => {
                const meta = PRIORITY_META[option];
                const selected = option === priority;
                return (
                  <Pressable
                    key={option}
                    onPress={() => setPriority(option)}
                    style={[
                      styles.chip,
                      { borderColor: meta.color },
                      selected && { backgroundColor: meta.color },
                    ]}
                  >
                    <Text style={[styles.chipText, { color: selected ? '#fff' : meta.color }]}>
                      {meta.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.actions}>
              <Pressable onPress={handleDismiss} style={styles.action}>
                <Text style={styles.cancel}>CANCEL</Text>
              </Pressable>
              <Pressable onPress={handleSubmit} style={styles.action}>
                <Text style={styles.add}>ADD</Text>
              </Pressable>
            </View>
          </Pressable>
        </KeyboardAvoidingView>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 24,
  },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 20 },
  heading: { fontSize: 20, fontWeight: '700', marginBottom: 16, color: '#1a1a1a' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#1a1a1a',
  },
  inputError: { borderColor: '#D32F2F' },
  error: { color: '#D32F2F', fontSize: 12, marginTop: 6 },
  label: { marginTop: 18, marginBottom: 8, fontSize: 13, color: '#666', fontWeight: '600' },
  priorityRow: { flexDirection: 'row', gap: 8 },
  chip: {
    borderWidth: 1.5,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 16,
  },
  chipText: { fontSize: 14, fontWeight: '600' },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 22, gap: 8 },
  action: { paddingVertical: 8, paddingHorizontal: 12 },
  cancel: { color: '#666', fontWeight: '700' },
  add: { color: '#6200EE', fontWeight: '700' },
});
