import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { formatStatus, StatusFilter } from '../utils';
import { colors, spacing } from '../theme';

const FILTERS: StatusFilter[] = [
  'todas',
  'pendiente',
  'en_progreso',
  'completada',
];

const filterLabels: Record<StatusFilter, string> = {
  todas: 'Todas',
  pendiente: formatStatus('pendiente'),
  en_progreso: formatStatus('en_progreso'),
  completada: formatStatus('completada'),
};

interface FilterChipsProps {
  selected: StatusFilter;
  onSelect: (filter: StatusFilter) => void;
}

export function FilterChips({ selected, onSelect }: FilterChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {FILTERS.map((filter) => {
        const isActive = selected === filter;
        return (
          <Pressable
            key={filter}
            onPress={() => onSelect(filter)}
            style={({ pressed }) => [
              styles.chip,
              isActive ? styles.chipActive : styles.chipInactive,
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.text, isActive && styles.textActive]}>
              {filterLabels[filter]}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: 999,
  },
  chipInactive: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.primary,
  },
  text: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  textActive: {
    color: colors.white,
  },
  pressed: {
    opacity: 0.8,
  },
});
