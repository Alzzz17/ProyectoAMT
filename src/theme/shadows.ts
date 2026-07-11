import { Platform, ViewStyle } from 'react-native';

function createShadow(
  offsetY: number,
  opacity: number,
  radius: number,
  elevation: number
): ViewStyle {
  return {
    ...(Platform.OS === 'ios'
      ? {
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: offsetY },
          shadowOpacity: opacity,
          shadowRadius: radius,
        }
      : { elevation }),
  };
}

export const shadows = {
  sm: createShadow(1, 0.05, 4, 1),
  md: createShadow(2, 0.08, 6, 2),
  lg: createShadow(4, 0.1, 10, 4),
} as const;
