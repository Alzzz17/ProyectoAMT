import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

interface AvatarProps {
  name: string;
  size?: number;
}

export function Avatar({ name, size = 80 }: AvatarProps) {
  const initials = name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <View
      style={[
        styles.avatar,
        { width: size, height: size, borderRadius: size / 2.5 },
      ]}
    >
      <Text style={[styles.initials, { fontSize: size * 0.34 }]}>
        {initials}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  initials: {
    color: colors.textPrimary,
    fontWeight: '800',
  },
});
