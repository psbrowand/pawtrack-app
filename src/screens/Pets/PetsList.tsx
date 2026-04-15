import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { Spacing, Layout, FontSize, FontWeight } from '../../constants';
import type { PetsScreenProps } from '../../types/navigation';

const SPECIES_ICONS = {
  dog: 'logo-octocat' as const,
  cat: 'logo-octocat' as const,
  bird: 'color-filter-outline' as const,
  rabbit: 'ellipse-outline' as const,
  default: 'paw-outline' as const,
};

export function PetsList({ navigation }: PetsScreenProps<'PetsList'>) {
  const { colors } = useTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.divider }]}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>My Pets</Text>
        <TouchableOpacity
          style={[styles.addBtn, { backgroundColor: colors.primary }]}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero card */}
        <View style={[styles.heroCard, { backgroundColor: colors.primaryContainer, borderColor: colors.border }]}>
          <Ionicons name="paw" size={48} color={colors.primary} />
          <Text style={[styles.heroTitle, { color: colors.primary }]}>Pets</Text>
          <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
            Add your pets to start tracking their health, activities, and care reminders. Tap the + button to add your first companion.
          </Text>
        </View>

        {/* Species quick-add hints */}
        <Text style={[styles.sectionLabel, { color: colors.textTertiary }]}>
          WHAT KINDS OF PETS CAN I TRACK?
        </Text>
        <View style={styles.speciesGrid}>
          {(['Dog', 'Cat', 'Bird', 'Rabbit', 'Hamster', 'Fish', 'Reptile', 'Other'] as const).map((s) => (
            <View
              key={s}
              style={[styles.speciesChip, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <Ionicons name="paw-outline" size={16} color={colors.primary} />
              <Text style={[styles.speciesLabel, { color: colors.textSecondary }]}>{s}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.emptyState, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="paw-outline" size={40} color={colors.textDisabled} />
          <Text style={[styles.emptyTitle, { color: colors.textSecondary }]}>No pets yet</Text>
          <Text style={[styles.emptyBody, { color: colors.textTertiary }]}>
            Your pets will appear here after you add them. Each pet gets their own profile, health timeline, and activity log.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenPaddingHorizontal,
    paddingVertical: Spacing[4],
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  title: { fontSize: FontSize['2xl'], fontWeight: FontWeight.bold },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    padding: Layout.screenPaddingHorizontal,
    paddingBottom: Spacing[10],
    gap: Spacing[4],
  },
  heroCard: {
    borderRadius: Layout.cardBorderRadius,
    borderWidth: 1,
    padding: Spacing[6],
    alignItems: 'center',
    gap: Spacing[3],
  },
  heroTitle: { fontSize: FontSize['2xl'], fontWeight: FontWeight.bold },
  heroSubtitle: { fontSize: FontSize.sm, textAlign: 'center', lineHeight: 20 },
  sectionLabel: { fontSize: FontSize.xs, fontWeight: FontWeight.semibold, letterSpacing: 0.8 },
  speciesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing[2] },
  speciesChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[1],
    paddingHorizontal: Spacing[3],
    paddingVertical: Spacing[1.5],
    borderRadius: 20,
    borderWidth: 1,
  },
  speciesLabel: { fontSize: FontSize.sm },
  emptyState: {
    borderRadius: Layout.cardBorderRadius,
    borderWidth: 1,
    borderStyle: 'dashed',
    padding: Spacing[6],
    alignItems: 'center',
    gap: Spacing[3],
  },
  emptyTitle: { fontSize: FontSize.base, fontWeight: FontWeight.semibold },
  emptyBody: { fontSize: FontSize.sm, textAlign: 'center', lineHeight: 20 },
});
