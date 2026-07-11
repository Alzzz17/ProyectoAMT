import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { TaskStatus } from '../models';
import { formatStatus } from '../utils';
import { colors, spacing } from '../theme';

interface StatusChipProps {
  status: TaskStatus;
  size?: 'sm' | 'md';
}

export function StatusChip({ status, size = 'md' }: StatusChipProps) {
  const color = colors.status[status];

  return (
    <View
      style={[
        styles.chip,
        size === 'sm' && styles.chipSm,
        { borderColor: color },
      ]}
    >
      <Text style={[styles.text, size === 'sm' && styles.textSm, { color }]}>
        {formatStatus(status)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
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
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
  textSm: {
    fontSize: 11,
  },
});
