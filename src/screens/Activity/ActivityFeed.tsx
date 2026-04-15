import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { Spacing, Layout, FontSize, FontWeight } from '../../constants';
import type { ActivityScreenProps } from '../../types/navigation';

type ActivityTypeInfo = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  color: string;
  description: string;
};

const ACTIVITY_TYPES: ActivityTypeInfo[] = [
  { icon: 'walk-outline', label: 'Walk', color: '#2D6A4F', description: 'Outdoor walks and strolls' },
  { icon: 'bicycle-outline', label: 'Run', color: '#039BE5', description: 'Runs and jogs' },
  { icon: 'basketball-outline', label: 'Play', color: '#F57C00', description: 'Fetch, tug, free play' },
  { icon: 'school-outline', label: 'Training', color: '#7B1FA2', description: 'Commands and tricks' },
  { icon: 'water-outline', label: 'Swim', color: '#00838F', description: 'Pool or lake swimming' },
  { icon: 'cut-outline', label: 'Grooming', color: '#C2185B', description: 'Brush, bath, trim' },
  { icon: 'restaurant-outline', label: 'Feeding', color: '#558B2F', description: 'Meals and treats' },
];

export function ActivityFeed({ navigation }: ActivityScreenProps<'ActivityFeed'>) {
  const { colors } = useTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { borderBottomColor: colors.divider }]}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Activity</Text>
        <View style={[styles.badge, { backgroundColor: colors.primaryContainer }]}>
          <Text style={[styles.badgeText, { color: colors.primary }]}>0 today</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={[styles.heroCard, { backgroundColor: '#039BE5' }]}>
          <Ionicons name="fitness-outline" size={40} color="rgba(255,255,255,0.3)" style={styles.heroIcon} />
          <Text style={styles.heroTitle}>Activity</Text>
          <Text style={styles.heroSubtitle}>
            Log walks, runs, play sessions, and more. Build a complete picture of your pet's fitness and habits.
          </Text>
        </View>

        {/* Activity type grid */}
        <Text style={[styles.sectionLabel, { color: colors.textTertiary }]}>ACTIVITY TYPES</Text>
        <View style={styles.typeGrid}>
          {ACTIVITY_TYPES.map((t) => (
            <View
              key={t.label}
              style={[styles.typeCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <View style={[styles.typeIconCircle, { backgroundColor: t.color + '18' }]}>
                <Ionicons name={t.icon} size={22} color={t.color} />
              </View>
              <Text style={[styles.typeLabel, { color: colors.textPrimary }]}>{t.label}</Text>
              <Text style={[styles.typeDesc, { color: colors.textTertiary }]}>{t.description}</Text>
            </View>
          ))}
        </View>

        {/* Empty timeline */}
        <View style={[styles.emptyState, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="time-outline" size={40} color={colors.textDisabled} />
          <Text style={[styles.emptyTitle, { color: colors.textSecondary }]}>No activities logged</Text>
          <Text style={[styles.emptyBody, { color: colors.textTertiary }]}>
            Your activity timeline will appear here. Each entry shows duration, distance (if applicable), and notes.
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
  badge: {
    paddingHorizontal: Spacing[3],
    paddingVertical: Spacing[1],
    borderRadius: 20,
  },
  badgeText: { fontSize: FontSize.sm, fontWeight: FontWeight.semibold },
  scroll: {
    padding: Layout.screenPaddingHorizontal,
    paddingBottom: Spacing[10],
    gap: Spacing[4],
  },
  heroCard: {
    borderRadius: Layout.cardBorderRadius,
    padding: Spacing[6],
    overflow: 'hidden',
  },
  heroIcon: { position: 'absolute', right: Spacing[3], top: Spacing[3] },
  heroTitle: { fontSize: FontSize['2xl'], fontWeight: FontWeight.bold, color: '#fff', marginBottom: Spacing[1] },
  heroSubtitle: { fontSize: FontSize.sm, color: 'rgba(255,255,255,0.85)', lineHeight: 20 },
  sectionLabel: { fontSize: FontSize.xs, fontWeight: FontWeight.semibold, letterSpacing: 0.8 },
  typeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing[3] },
  typeCard: {
    width: '47%',
    borderRadius: Layout.cardBorderRadiusSm,
    borderWidth: 1,
    padding: Spacing[3],
    gap: Spacing[1],
  },
  typeIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing[1],
  },
  typeLabel: { fontSize: FontSize.sm, fontWeight: FontWeight.semibold },
  typeDesc: { fontSize: FontSize.xs, lineHeight: 16 },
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
