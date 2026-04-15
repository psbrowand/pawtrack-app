/**
 * useTheme — returns the active color set based on system color scheme.
 * Drop-in for any component that needs themed colors.
 */
import { useColorScheme } from 'react-native';
import { DarkColors, LightColors, type Colors } from '../constants/colors';

export function useTheme(): { colors: Colors; isDark: boolean } {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  return {
    colors: (isDark ? DarkColors : LightColors) as Colors,
    isDark,
  };
}
