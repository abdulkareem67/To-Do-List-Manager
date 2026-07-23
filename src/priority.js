/**
 * Priority levels. `value` is what gets persisted, and it doubles as the sort
 * order — lower value sorts first, so HIGH tasks float to the top.
 */
export const Priority = {
  HIGH: 0,
  MEDIUM: 1,
  LOW: 2,
};

export const PRIORITY_META = {
  [Priority.HIGH]: { label: 'High', color: '#D32F2F' },
  [Priority.MEDIUM]: { label: 'Medium', color: '#F57C00' },
  [Priority.LOW]: { label: 'Low', color: '#388E3C' },
};

export const PRIORITY_OPTIONS = [Priority.HIGH, Priority.MEDIUM, Priority.LOW];

export function priorityFromValue(value) {
  return PRIORITY_META[value] ? value : Priority.MEDIUM;
}
