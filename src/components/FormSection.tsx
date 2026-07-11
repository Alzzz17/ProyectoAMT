import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { clay, spacing, typography } from '../theme';

interface FormSectionProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  style?: ViewStyle;
}

export function FormSection({
  title,
  subtitle,
  children,
  style,
}: FormSectionProps) {
  return (
    <View style={[styles.section, style]}>
      <View style={styles.header}>
        <Text style={styles.overline}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      <View style={styles.body}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.lg,
  },
  header: {
    marginBottom: spacing.md,
    gap: spacing.xs,
  },
  overline: {
    ...typography.overline,
  },
  subtitle: {
    ...typography.bodySmall,
  },
  body: {
    ...clay.elevated('xl'),
    padding: spacing.lg,
    gap: spacing.xs,
  },
});
