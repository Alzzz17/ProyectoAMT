import React from 'react';
import { View, ViewStyle } from 'react-native';

import { ClayRadius, ClayVariant, clayStyle } from '../theme';

interface ClaySurfaceProps {
  children: React.ReactNode;
  variant?: ClayVariant;
  radius?: ClayRadius;
  style?: ViewStyle;
}

export function ClaySurface({
  children,
  variant = 'raised',
  radius = 'lg',
  style,
}: ClaySurfaceProps) {
  return (
    <View style={[clayStyle(variant, radius), style]}>{children}</View>
  );
}
