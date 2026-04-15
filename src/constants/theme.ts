/**
 * PawTrack Design System
 * Earthy green accent palette with dark mode support.
 * Base spacing unit: 4px
 */

// ─── Color Palette ────────────────────────────────────────────────────────────

export const palette = {
  // Earthy Green family (#2D6A4F base)
  green50: '#D8F3DC',
  green100: '#B7E4C7',
  green200: '#95D5B2',
  green300: '#74C69D',
  green400: '#52B788',
  green500: '#40916C',
  green600: '#2D6A4F',  // Brand primary
  green700: '#1B4332',
  green800: '#0A2618',
  green900: '#051209',

  // Neutrals
  white: '#FFFFFF',
  gray50: '#F9F9F7',
  gray100: '#F0F0EC',
  gray200: '#E2E2DC',
  gray300: '#CBCBC4',
  gray400: '#A8A8A0',
  gray500: '#737370',
  gray600: '#57575400',
  gray700: '#3D3D3A',
  gray800: '#252523',
  gray900: '#121210',
  black: '#000000',

  // Semantic
  error: '#E63946',
  errorLight: '#FADADD',
  warning: '#F4A261',
  warningLight: '#FDE8D5',
  success: '#52B788',
  successLight: '#D8F3DC',
  info: '#457B9D',
  infoLight: '#D6E8F2',

  // Species accent colors (used for pet type tags)
  dog: '#8B6914',
  cat: '#7B3F8E',
  bird: '#1A7DA8',
  rabbit: '#C45E8A',
  fish: '#1D8A76',
  reptile: '#5A7A2B',
  other: '#6B6B6B',
} as const;

// ─── Semantic Color Tokens ─────────────────────────────────────────────────────

export const lightColors = {
  // Backgrounds
  background: palette.gray50,
  backgroundSecondary: palette.white,
  backgroundTertiary: palette.gray100,

  // Surfaces (cards, modals, sheets)
  surface: palette.white,
  surfaceElevated: palette.white,
  surfaceSubtle: palette.gray50,

  // Brand
  primary: palette.green600,
  primaryLight: palette.green400,
  primaryDark: palette.green700,
  primarySubtle: palette.green50,
  primaryContainer: palette.green50,
  onPrimary: palette.white,

  // Text
  textPrimary: '#1A1A18',
  textSecondary: palette.gray500,
  textTertiary: palette.gray400,
  textDisabled: palette.gray300,
  textInverse: palette.white,
  textOnPrimary: palette.white,

  // Borders
  border: palette.gray200,
  borderFocus: palette.green600,
  borderSubtle: palette.gray100,

  // Status
  error: palette.error,
  errorContainer: palette.errorLight,
  warning: palette.warning,
  warningContainer: palette.warningLight,
  success: palette.success,
  successContainer: palette.successLight,
  info: palette.info,
  infoContainer: palette.infoLight,

  // Tab bar
  tabBarBackground: palette.white,
  tabBarBorder: palette.gray200,
  tabBarActive: palette.green600,
  tabBarInactive: palette.gray400,

  // Misc
  shadow: '#00000014',
  overlay: '#00000066',
  divider: palette.gray200,
  placeholder: palette.gray300,
  icon: palette.gray500,
  iconActive: palette.green600,
} as const;

export const darkColors = {
  // Backgrounds
  background: '#0F1310',
  backgroundSecondary: '#161C18',
  backgroundTertiary: '#1E2820',

  // Surfaces
  surface: '#1A2118',
  surfaceElevated: '#222D20',
  surfaceSubtle: '#161C18',

  // Brand
  primary: palette.green400,
  primaryLight: palette.green300,
  primaryDark: palette.green500,
  primarySubtle: '#1B4332',
  primaryContainer: '#1B4332',
  onPrimary: palette.white,

  // Text
  textPrimary: '#F0F5F2',
  textSecondary: '#9DB8A8',
  textTertiary: '#6E8E7C',
  textDisabled: '#3E5449',
  textInverse: '#1A1A18',
  textOnPrimary: palette.white,

  // Borders
  border: '#2A3D30',
  borderFocus: palette.green400,
  borderSubtle: '#1F2E24',

  // Status
  error: '#FF6B74',
  errorContainer: '#3D1215',
  warning: '#F6B77A',
  warningContainer: '#3D2808',
  success: palette.green400,
  successContainer: '#1B3D2A',
  info: '#6AAFD4',
  infoContainer: '#0E2535',

  // Tab bar
  tabBarBackground: '#161C18',
  tabBarBorder: '#2A3D30',
  tabBarActive: palette.green400,
  tabBarInactive: '#6E8E7C',

  // Misc
  shadow: '#00000040',
  overlay: '#00000080',
  divider: '#2A3D30',
  placeholder: '#3E5449',
  icon: '#6E8E7C',
  iconActive: palette.green400,
} as const;

/** Shape-only constraint — same keys as lightColors, any string values. */
type ColorRecord = Record<keyof typeof lightColors, string>;

export type ColorScheme = ColorRecord;

// ─── Typography ───────────────────────────────────────────────────────────────

export const typography = {
  fontFamily: {
    regular: undefined,    // System default (San Francisco / Roboto)
    medium: undefined,
    semiBold: undefined,
    bold: undefined,
    mono: undefined,
  },
  fontSize: {
    xs: 11,
    sm: 13,
    base: 15,
    md: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 34,
    '5xl': 40,
  },
  lineHeight: {
    tight: 1.2,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semiBold: '600' as const,
    bold: '700' as const,
    extraBold: '800' as const,
  },
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
    widest: 2,
  },
} as const;

// ─── Spacing Scale (4px base) ─────────────────────────────────────────────────

export const spacing = {
  px: 1,
  0.5: 2,
  1: 4,
  1.5: 6,
  2: 8,
  2.5: 10,
  3: 12,
  3.5: 14,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
  28: 112,
  32: 128,
} as const;

// ─── Border Radius ────────────────────────────────────────────────────────────

export const borderRadius = {
  none: 0,
  xs: 4,
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  '3xl': 24,
  full: 9999,
} as const;

// ─── Shadows ──────────────────────────────────────────────────────────────────

export const shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  xs: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 12,
  },
} as const;

// ─── Z-Index ──────────────────────────────────────────────────────────────────

export const zIndex = {
  hide: -1,
  base: 0,
  raised: 1,
  dropdown: 10,
  sticky: 20,
  overlay: 30,
  modal: 40,
  popover: 50,
  toast: 60,
} as const;

// ─── Animation ────────────────────────────────────────────────────────────────

export const animation = {
  duration: {
    fast: 150,
    normal: 250,
    slow: 400,
    verySlow: 600,
  },
  easing: {
    // Use with Animated or Reanimated
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
    spring: 'spring',
  },
} as const;

// ─── Composed Theme Object ────────────────────────────────────────────────────

export const lightTheme = {
  colors: lightColors,
  typography,
  spacing,
  borderRadius,
  shadows,
  zIndex,
  animation,
  isDark: false,
} as const;

export const darkTheme = {
  colors: darkColors,
  typography,
  spacing,
  borderRadius,
  shadows,
  zIndex,
  animation,
  isDark: true,
} as const;

export type Theme = typeof lightTheme;
export type Colors = typeof lightColors;

export default { light: lightTheme, dark: darkTheme };
