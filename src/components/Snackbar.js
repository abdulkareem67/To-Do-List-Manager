import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const DURATION_MS = 4000;

export default function Snackbar({ message, actionLabel, onAction, onDismiss }) {
  useEffect(() => {
    if (!message) return undefined;
    const timer = setTimeout(onDismiss, DURATION_MS);
    return () => clearTimeout(timer);
  }, [message, onDismiss]);

  if (!message) return null;

  return (
    <View style={styles.bar}>
      <Text style={styles.message} numberOfLines={2}>
        {message}
      </Text>
      {!!actionLabel && (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 24,
    backgroundColor: '#323232',
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    elevation: 6,
  },
  message: { color: '#fff', flex: 1, fontSize: 14 },
  action: { color: '#BB86FC', fontWeight: '700', fontSize: 14 },
});
