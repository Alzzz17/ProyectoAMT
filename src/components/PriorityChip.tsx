import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { TaskPriority } from '../models';
import { formatPriority } from '../utils';
import { colors, spacing } from '../theme';

interface PriorityChipProps {
  priority: TaskPriority;
  size?: 'sm' | 'md';
}

export function PriorityChip({ priority, size = 'md' }: PriorityChipProps) {
  const color = colors.priority[priority];

  return (
    <View
      style={[
        styles.chip,
        size === 'sm' && styles.chipSm,
        { borderColor: color },
      ]}
    >
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.text, size === 'sm' && styles.textSm, { color }]}>
        {formatPriority(priority)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 999,
    alignSelf: 'flex-start',
    borderWidth: 1,
    backgroundColor: colors.white,
  },
  chipSm: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    marginRight: spacing.xs,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
  textSm: {
    fontSize: 11,
  },
});
