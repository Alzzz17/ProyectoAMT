import React from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';

import { borderRadius, colors, spacing, typography } from '../theme';

interface InputProps extends TextInputProps {
  label: string;
  error?: string;
}

export function Input({ label, error, style, multiline, ...props }: InputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          multiline && styles.multiline,
          error ? styles.inputError : null,
          style,
        ]}
        placeholderTextColor={colors.textMuted}
        multiline={multiline}
        {...props}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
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
  input: {
    backgroundColor: colors.clayInset,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: Platform.OS === 'ios' ? 15 : spacing.md,
    fontSize: 16,
    color: colors.textPrimary,
    fontWeight: '500',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  multiline: {
    minHeight: 100,
    ...(Platform.OS === 'android'
      ? { textAlignVertical: 'top' }
      : { paddingTop: 15 }),
  },
  inputError: {
    borderColor: colors.textPrimary,
  },
  error: {
    color: colors.textPrimary,
    fontSize: 12,
    marginTop: spacing.xs,
    fontWeight: '600',
  },
});
