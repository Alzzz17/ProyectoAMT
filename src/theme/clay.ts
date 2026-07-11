import { Platform, ViewStyle } from 'react-native';

import { colors } from './colors';
import { borderRadius } from './spacing';

export type ClayVariant = 'raised' | 'inset' | 'flat' | 'elevated';
export type ClayRadius = keyof typeof borderRadius;

function platformShadow(opacity: number, radius: number, elevation: number): ViewStyle {
  return Platform.select({
    ios: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: opacity,
      shadowRadius: radius,
    },
    android: { elevation },
    default: {},
  }) as ViewStyle;
}

export function clayStyle(
  variant: ClayVariant = 'raised',
  radius: ClayRadius = 'lg'
): ViewStyle {
  const rounded: ViewStyle = { borderRadius: borderRadius[radius] };

  switch (variant) {
    case 'inset':
      return {
        backgroundColor: colors.clayInset,
        ...rounded,
      };
    case 'flat':
      return {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        ...rounded,
      };
    case 'elevated':
      return {
        backgroundColor: colors.surface,
        ...rounded,
        ...platformShadow(0.08, 16, 6),
      };
    case 'raised':
    default:
      return {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        ...rounded,
        ...platformShadow(0.06, 12, 3),
      };
  }
}

export const clay = {
  raised: (radius: ClayRadius = 'lg') => clayStyle('raised', radius),
  inset: (radius: ClayRadius = 'md') => clayStyle('inset', radius),
  flat: (radius: ClayRadius = 'lg') => clayStyle('flat', radius),
  elevated: (radius: ClayRadius = 'xl') => clayStyle('elevated', radius),
} as const;
