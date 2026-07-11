import { useHeaderHeight } from '@react-navigation/elements';
import React from 'react';
import {
  KeyboardAvoidingView,
  KeyboardAvoidingViewProps,
  Platform,
  StyleSheet,
} from 'react-native';

interface KeyboardAvoidingContainerProps extends KeyboardAvoidingViewProps {
  children: React.ReactNode;
  withHeader?: boolean;
}

export function KeyboardAvoidingContainer({
  children,
  withHeader = false,
  style,
  behavior,
  keyboardVerticalOffset,
  ...props
}: KeyboardAvoidingContainerProps) {
  const headerHeight = useHeaderHeight();

  return (
    <KeyboardAvoidingView
      style={[styles.flex, style]}
      behavior={
        behavior ?? (Platform.OS === 'ios' ? 'padding' : undefined)
      }
      keyboardVerticalOffset={
        keyboardVerticalOffset ??
        (Platform.OS === 'ios' && withHeader ? headerHeight : 0)
      }
      {...props}
    >
      {children}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
});
