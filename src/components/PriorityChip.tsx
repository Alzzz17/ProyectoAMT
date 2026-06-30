import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { TaskPriority } from '../models';
import { formatPriority } from '../utils';
import { borderRadius, colors, spacing } from '../theme';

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
        { backgroundColor: `${color}18` },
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
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  chipSm: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  dot: {
    width: 6,
    height: 6,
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
