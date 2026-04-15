/**
 * PawTrack component style constants.
 * Reusable style recipes for Button, Card, and Input components.
 * Colors are referenced by role — apply via theme at render time.
 */
import { StyleSheet } from 'react-native';
import { BorderRadius, Layout, Shadow, Spacing } from './spacing';
import { FontSize, FontWeight, TextStyles } from './typography';

// ---------------------------------------------------------------------------
// Button styles
// ---------------------------------------------------------------------------

export const ButtonStyles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Layout.buttonBorderRadius,
    gap: Spacing[2],
  },
  sizeLg: {
    height: Layout.buttonHeightLg,
    paddingHorizontal: Spacing[6],
  },
  sizeMd: {
    height: Layout.buttonHeightMd,
    paddingHorizontal: Spacing[5],
  },
  sizeSm: {
    height: Layout.buttonHeightSm,
    paddingHorizontal: Spacing[4],
  },
  labelLg: {
    ...TextStyles.buttonLarge,
  },
  labelMd: {
    ...TextStyles.buttonMedium,
  },
  labelSm: {
    ...TextStyles.buttonSmall,
  },
  iconOnly: {
    paddingHorizontal: 0,
    aspectRatio: 1,
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  disabled: {
    opacity: 0.45,
  },
});

// Variant token shapes (colors applied at theme level in component)
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'lg' | 'md' | 'sm';

// ---------------------------------------------------------------------------
// Card styles
// ---------------------------------------------------------------------------

export const CardStyles = StyleSheet.create({
  base: {
    borderRadius: Layout.cardBorderRadius,
    overflow: 'hidden',
  },
  padded: {
    padding: Layout.cardPadding,
  },
  paddedSm: {
    padding: Spacing[3],
  },
  paddedLg: {
    padding: Spacing[5],
  },
  elevated: {
    ...Shadow.md,
  },
  elevatedSm: {
    ...Shadow.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
  },
  pressable: {
    // pressable state handled in component
  },
});

// ---------------------------------------------------------------------------
// Input styles
// ---------------------------------------------------------------------------

export const InputStyles = StyleSheet.create({
  container: {
    gap: Spacing[1],
  },
  label: {
    ...TextStyles.labelMedium,
  },
  field: {
    height: Layout.inputHeight,
    borderRadius: Layout.inputBorderRadius,
    borderWidth: 1.5,
    paddingHorizontal: Spacing[4],
    ...TextStyles.bodyLarge,
  },
  multiline: {
    height: 'auto',
    minHeight: Layout.inputHeight,
    paddingTop: Spacing[3],
    paddingBottom: Spacing[3],
    textAlignVertical: 'top',
  },
  helperText: {
    ...TextStyles.caption,
  },
  errorText: {
    ...TextStyles.caption,
  },
  withIconLeft: {
    paddingLeft: Spacing[11],
  },
  withIconRight: {
    paddingRight: Spacing[11],
  },
  iconLeft: {
    position: 'absolute',
    left: Spacing[4],
    alignSelf: 'center',
  },
  iconRight: {
    position: 'absolute',
    right: Spacing[4],
    alignSelf: 'center',
  },
});

// ---------------------------------------------------------------------------
// List item styles
// ---------------------------------------------------------------------------

export const ListItemStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: Layout.listItemHeight,
    paddingHorizontal: Layout.screenPaddingHorizontal,
    gap: Spacing[3],
  },
  content: {
    flex: 1,
    gap: Spacing[0.5],
  },
  title: {
    ...TextStyles.bodyLarge,
    fontWeight: FontWeight.medium,
  },
  subtitle: {
    ...TextStyles.bodySmall,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: Layout.screenPaddingHorizontal + Layout.iconSizeMd + Spacing[3],
  },
});

// ---------------------------------------------------------------------------
// Section header
// ---------------------------------------------------------------------------

export const SectionStyles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenPaddingHorizontal,
    height: Layout.sectionHeaderHeight,
  },
  title: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
});

// ---------------------------------------------------------------------------
// Badge / pill
// ---------------------------------------------------------------------------

export const BadgeStyles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing[2],
    paddingVertical: Spacing[0.5],
    gap: Spacing[1],
  },
  label: {
    ...TextStyles.labelSmall,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
