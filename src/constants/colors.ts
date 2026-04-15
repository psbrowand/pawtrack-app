/**
 * PawTrack color palette — nature-inspired with earthy green accent.
 * All colors are defined for both light and dark modes.
 */

export const Palette = {
  // Primary brand — forest green range
  green900: '#1B4332',
  green800: '#2D6A4F', // primary accent
  green700: '#40916C',
  green600: '#52B788',
  green500: '#74C69D',
  green400: '#95D5B2',
  green300: '#B7E4C7',
  green200: '#D8F3DC',
  green100: '#F0FAF2',

  // Earthy neutrals
  brown900: '#3E2723',
  brown700: '#5D4037',
  brown500: '#795548',
  brown300: '#A1887F',
  brown100: '#EFEBE9',

  // Warm sand
  sand900: '#4E342E',
  sand700: '#6D4C41',
  sand500: '#8D6E63',
  sand300: '#BCAAA4',
  sand100: '#FBF7F4',

  // Sky / accent
  sky700: '#0277BD',
  sky500: '#039BE5',
  sky300: '#4FC3F7',
  sky100: '#E1F5FE',

  // Semantic
  error: '#D32F2F',
  errorLight: '#FFCDD2',
  warning: '#F57C00',
  warningLight: '#FFE0B2',
  success: '#388E3C',
  successLight: '#C8E6C9',
  info: '#1976D2',
  infoLight: '#BBDEFB',

  // Base
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
} as const;

export const LightColors = {
  // Backgrounds
  background: '#F8FAF8',
  backgroundSecondary: '#EEF4EE',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  surfaceSubtle: '#F4F9F5',

  // Text
  textPrimary: '#1A1F1A',
  textSecondary: '#4A5568',
  textTertiary: '#718096',
  textDisabled: '#A0AEC0',
  textInverse: '#FFFFFF',
  textOnAccent: '#FFFFFF',

  // Brand
  primary: Palette.green800,       // #2D6A4F
  primaryLight: Palette.green600,
  primaryDark: Palette.green900,
  primaryContainer: Palette.green100,

  // Interactive
  link: Palette.sky700,
  focus: Palette.green600,

  // Borders
  border: '#D4E6D4',
  borderStrong: '#9DBE9D',
  divider: '#E8F0E8',

  // Tab bar
  tabBar: '#FFFFFF',
  tabBarBorder: '#E0EBE0',
  tabActive: Palette.green800,
  tabInactive: '#9CAD9C',

  // Status
  error: Palette.error,
  errorContainer: Palette.errorLight,
  warning: Palette.warning,
  warningContainer: Palette.warningLight,
  success: Palette.success,
  successContainer: Palette.successLight,
  info: Palette.info,
  infoContainer: Palette.infoLight,

  // Misc
  shadow: 'rgba(0, 0, 0, 0.08)',
  overlay: 'rgba(0, 0, 0, 0.4)',
  skeleton: '#E8F0E8',
} as const;

export const DarkColors = {
  // Backgrounds
  background: '#0F1A0F',
  backgroundSecondary: '#162116',
  surface: '#1A2A1A',
  surfaceElevated: '#213321',
  surfaceSubtle: '#192519',

  // Text
  textPrimary: '#EAF2EA',
  textSecondary: '#B8CEB8',
  textTertiary: '#7FA07F',
  textDisabled: '#4A6A4A',
  textInverse: '#0F1A0F',
  textOnAccent: '#FFFFFF',

  // Brand
  primary: Palette.green500,       // lighter in dark mode for contrast
  primaryLight: Palette.green400,
  primaryDark: Palette.green600,
  primaryContainer: '#1A3A2A',

  // Interactive
  link: Palette.sky300,
  focus: Palette.green400,

  // Borders
  border: '#2A4A2A',
  borderStrong: '#3D6B3D',
  divider: '#1E341E',

  // Tab bar
  tabBar: '#121E12',
  tabBarBorder: '#1E341E',
  tabActive: Palette.green400,
  tabInactive: '#4A6A4A',

  // Status
  error: '#EF9A9A',
  errorContainer: '#4A1010',
  warning: '#FFCC80',
  warningContainer: '#4A2800',
  success: '#A5D6A7',
  successContainer: '#1A3A1A',
  info: '#90CAF9',
  infoContainer: '#0A2040',

  // Misc
  shadow: 'rgba(0, 0, 0, 0.4)',
  overlay: 'rgba(0, 0, 0, 0.7)',
  skeleton: '#1E341E',
} as const;

export type ColorScheme = 'light' | 'dark';
export type LightColorKeys = keyof typeof LightColors;
export type DarkColorKeys = keyof typeof DarkColors;
export type Colors = typeof LightColors;
