/**
 * PawTrack spacing scale — 4px base grid.
 * All layout values should come from here to ensure consistency.
 */

export const Spacing = {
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
  11: 44,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
  32: 128,
} as const;

// Semantic aliases
export const Layout = {
  screenPaddingHorizontal: Spacing[4],   // 16px side gutter
  screenPaddingVertical: Spacing[5],     // 20px top/bottom
  cardPadding: Spacing[4],              // 16px card internal
  cardBorderRadius: 16,
  cardBorderRadiusSm: 12,
  cardBorderRadiusLg: 24,
  inputHeight: 52,
  inputBorderRadius: 12,
  buttonHeightLg: 54,
  buttonHeightMd: 44,
  buttonHeightSm: 36,
  buttonBorderRadius: 12,
  tabBarHeight: 64,
  headerHeight: 56,
  iconSizeSm: 16,
  iconSizeMd: 24,
  iconSizeLg: 32,
  iconSizeXl: 48,
  avatarSm: 36,
  avatarMd: 52,
  avatarLg: 72,
  avatarXl: 100,
  listItemHeight: 72,
  sectionHeaderHeight: 40,
  bottomSheetHandleHeight: 20,
} as const;

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const Shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 20,
    elevation: 12,
  },
} as const;
