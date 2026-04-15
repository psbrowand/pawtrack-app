/**
 * PawTrack typography scale.
 * Base: 16px. Scale steps: 4px increments on small end, larger jumps for display.
 */
import { Platform } from 'react-native';

// Font families
const fontFamilySans = Platform.select({
  ios: 'System',
  android: 'Roboto',
  default: 'System',
});

const fontFamilyMono = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});

export const FontFamily = {
  regular: fontFamilySans,
  medium: fontFamilySans,
  semibold: fontFamilySans,
  bold: fontFamilySans,
  mono: fontFamilyMono,
} as const;

export const FontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

// Size scale (xs → 3xl)
export const FontSize = {
  xs: 11,    // labels, captions
  sm: 13,    // secondary text
  md: 15,    // body (slightly below 16 feels native on mobile)
  base: 16,  // default body
  lg: 18,    // lead text
  xl: 20,    // subheadings
  '2xl': 24, // section headings
  '3xl': 30, // screen headings / hero
  '4xl': 36, // display
} as const;

// Line heights (1.3–1.6× for readability)
export const LineHeight = {
  tight: 1.2,
  snug: 1.35,
  normal: 1.5,
  relaxed: 1.65,
} as const;

// Pre-composed text style presets
export const TextStyles = {
  displayLarge: {
    fontSize: FontSize['4xl'],
    fontWeight: FontWeight.bold,
    lineHeight: FontSize['4xl'] * LineHeight.tight,
    letterSpacing: -0.5,
  },
  displayMedium: {
    fontSize: FontSize['3xl'],
    fontWeight: FontWeight.bold,
    lineHeight: FontSize['3xl'] * LineHeight.tight,
    letterSpacing: -0.3,
  },
  headingLarge: {
    fontSize: FontSize['2xl'],
    fontWeight: FontWeight.bold,
    lineHeight: FontSize['2xl'] * LineHeight.snug,
    letterSpacing: -0.2,
  },
  headingMedium: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.semibold,
    lineHeight: FontSize.xl * LineHeight.snug,
    letterSpacing: -0.1,
  },
  headingSmall: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
    lineHeight: FontSize.lg * LineHeight.snug,
    letterSpacing: 0,
  },
  bodyLarge: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.regular,
    lineHeight: FontSize.base * LineHeight.normal,
    letterSpacing: 0,
  },
  bodyMedium: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.regular,
    lineHeight: FontSize.md * LineHeight.normal,
    letterSpacing: 0,
  },
  bodySmall: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.regular,
    lineHeight: FontSize.sm * LineHeight.normal,
    letterSpacing: 0.1,
  },
  labelLarge: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    lineHeight: FontSize.md * LineHeight.snug,
    letterSpacing: 0.1,
  },
  labelMedium: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    lineHeight: FontSize.sm * LineHeight.snug,
    letterSpacing: 0.2,
  },
  labelSmall: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
    lineHeight: FontSize.xs * LineHeight.snug,
    letterSpacing: 0.3,
  },
  caption: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.regular,
    lineHeight: FontSize.xs * LineHeight.normal,
    letterSpacing: 0.2,
  },
  buttonLarge: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    lineHeight: FontSize.base * LineHeight.snug,
    letterSpacing: 0.2,
  },
  buttonMedium: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    lineHeight: FontSize.md * LineHeight.snug,
    letterSpacing: 0.2,
  },
  buttonSmall: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    lineHeight: FontSize.sm * LineHeight.snug,
    letterSpacing: 0.3,
  },
} as const;
