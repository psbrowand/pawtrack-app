import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { Spacing, Layout, FontSize, FontWeight } from '../../constants';
import type { DashboardScreenProps } from '../../types/navigation';

export function DashboardHome({ navigation }: DashboardScreenProps<'DashboardHome'>) {
  const { colors } = useTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: colors.textTertiary }]}>Good morning,</Text>
            <Text style={[styles.title, { color: colors.textPrimary }]}>Sam</Text>
          </View>
          <View style={[styles.avatarCircle, { backgroundColor: colors.primaryContainer }]}>
            <Ionicons name="person" size={22} color={colors.primary} />
          </View>
        </View>

        {/* Hero card */}
        <View style={[styles.heroCard, { backgroundColor: colors.primary }]}>
          <Ionicons name="paw" size={40} color="rgba(255,255,255,0.25)" style={styles.heroPaw} />
          <Text style={styles.heroLabel}>Dashboard</Text>
          <Text style={styles.heroSubtitle}>
            Your pets' daily overview lives here. Track walks, meals, and health at a glance.
          </Text>
        </View>

        {/* Quick-stat strip */}
        <View style={styles.statRow}>
          {[
            { icon: 'paw-outline' as const, label: 'My Pets', value: '—', color: colors.primary },
            { icon: 'fitness-outline' as const, label: 'Activities', value: '—', color: '#039BE5' },
            { icon: 'heart-outline' as const, label: 'Records', value: '—', color: '#E53935' },
          ].map((stat) => (
            <View
              key={stat.label}
              style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <Ionicons name={stat.icon} size={22} color={stat.color} />
              <Text style={[styles.statValue, { color: colors.textPrimary }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: colors.textTertiary }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Phase placeholder */}
        <View style={[styles.placeholderBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="construct-outline" size={32} color={colors.textTertiary} />
          <Text style={[styles.placeholderTitle, { color: colors.textSecondary }]}>
            Phase 2 coming soon
          </Text>
          <Text style={[styles.placeholderBody, { color: colors.textTertiary }]}>
            Recent activity timeline, reminders, and quick-add shortcuts will appear here once connected to the database layer.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: {
    padding: Layout.screenPaddingHorizontal,
    paddingBottom: Spacing[10],
    gap: Spacing[4],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: { fontSize: FontSize.sm },
  title: { fontSize: FontSize['2xl'], fontWeight: FontWeight.bold, marginTop: 2 },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCard: {
    borderRadius: Layout.cardBorderRadius,
    padding: Spacing[6],
    overflow: 'hidden',
  },
  heroPaw: { position: 'absolute', right: -8, top: -8 },
  heroLabel: {
    fontSize: FontSize['2xl'],
    fontWeight: FontWeight.bold,
    color: '#fff',
    marginBottom: Spacing[1],
  },
  heroSubtitle: { fontSize: FontSize.sm, color: 'rgba(255,255,255,0.8)', lineHeight: 20 },
  statRow: { flexDirection: 'row', gap: Spacing[3] },
  statCard: {
    flex: 1,
    borderRadius: Layout.cardBorderRadiusSm,
    borderWidth: 1,
    padding: Spacing[3],
    alignItems: 'center',
    gap: Spacing[1],
  },
  statValue: { fontSize: FontSize.xl, fontWeight: FontWeight.bold },
  statLabel: { fontSize: FontSize.xs },
  placeholderBox: {
    borderRadius: Layout.cardBorderRadius,
    borderWidth: 1,
    borderStyle: 'dashed',
    padding: Spacing[6],
    alignItems: 'center',
    gap: Spacing[3],
  },
  placeholderTitle: { fontSize: FontSize.base, fontWeight: FontWeight.semibold },
  placeholderBody: { fontSize: FontSize.sm, textAlign: 'center', lineHeight: 20 },
});
