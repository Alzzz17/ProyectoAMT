import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { borderRadius, colors, spacing, typography } from '../theme';
import { CalendarDrawer } from './CalendarDrawer';

interface DateInputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function DateInputField({
  label,
  value,
  onChange,
  error,
}: DateInputFieldProps) {
  const [drawerVisible, setDrawerVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        onPress={() => setDrawerVisible(true)}
        style={[styles.field, error ? styles.fieldError : null]}
        accessibilityRole="button"
        accessibilityLabel="Abrir calendario"
      >
        <View style={styles.iconWrap}>
          <Ionicons name="calendar" size={18} color={colors.textPrimary} />
        </View>
        <Text style={[styles.value, !value && styles.placeholder]}>
          {value || 'Selecciona una fecha'}
        </Text>
        <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
      </Pressable>
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <CalendarDrawer
        visible={drawerVisible}
        value={value}
        onClose={() => setDrawerVisible(false)}
        onSelect={onChange}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    ...typography.label,
    marginBottom: spacing.sm,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.clayInset,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 13,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  fieldError: {
    borderColor: colors.textPrimary,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  placeholder: {
    color: colors.textMuted,
    fontWeight: '500',
  },
  error: {
    color: colors.textPrimary,
    fontSize: 12,
    marginTop: spacing.xs,
    fontWeight: '600',
  },
});
