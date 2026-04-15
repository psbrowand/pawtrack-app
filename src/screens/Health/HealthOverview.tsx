import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { Spacing, Layout, FontSize, FontWeight } from '../../constants';
import type { HealthScreenProps } from '../../types/navigation';

type RecordTypeInfo = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  color: string;
  detail: string;
};

const RECORD_TYPES: RecordTypeInfo[] = [
  { icon: 'medical-outline', label: 'Vet Visit', color: '#1976D2', detail: 'Checkups and consultations' },
  { icon: 'shield-checkmark-outline', label: 'Vaccination', color: '#2D6A4F', detail: 'Core and non-core vaccines' },
  { icon: 'bandage-outline', label: 'Medication', color: '#F57C00', detail: 'Prescriptions and supplements' },
  { icon: 'scale-outline', label: 'Weight', color: '#7B1FA2', detail: 'Body weight tracking' },
  { icon: 'happy-outline', label: 'Dental', color: '#00838F', detail: 'Cleanings and oral health' },
  { icon: 'flask-outline', label: 'Lab Result', color: '#C2185B', detail: 'Blood work, urinalysis' },
  { icon: 'bug-outline', label: 'Parasite Tx', color: '#558B2F', detail: 'Flea, tick, heartworm' },
];

export function HealthOverview({ navigation }: HealthScreenProps<'HealthOverview'>) {
  const { colors } = useTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { borderBottomColor: colors.divider }]}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Health</Text>
        <Ionicons name="heart-outline" size={24} color={colors.primary} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={[styles.heroCard, { backgroundColor: '#E53935' }]}>
          <Ionicons name="heart" size={40} color="rgba(255,255,255,0.25)" style={styles.heroIcon} />
          <Text style={styles.heroTitle}>Health</Text>
          <Text style={styles.heroSubtitle}>
            Keep a complete health timeline for each pet — vet visits, vaccinations, medications, weight, and more.
          </Text>
        </View>

        {/* Reminder teaser */}
        <View style={[styles.reminderRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.reminderIcon, { backgroundColor: '#FFF3E0' }]}>
            <Ionicons name="notifications-outline" size={22} color="#F57C00" />
          </View>
          <View style={styles.reminderContent}>
            <Text style={[styles.reminderTitle, { color: colors.textPrimary }]}>Reminders</Text>
            <Text style={[styles.reminderSubtitle, { color: colors.textTertiary }]}>
              Set due-date alerts for vaccinations, medications, and vet appointments
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textDisabled} />
        </View>

        {/* Record types */}
        <Text style={[styles.sectionLabel, { color: colors.textTertiary }]}>RECORD TYPES</Text>
        {RECORD_TYPES.map((rt) => (
          <View
            key={rt.label}
            style={[styles.recordRow, { backgroundColor: colors.surface, borderColor: colors.border }]}
          >
            <View style={[styles.recordIconCircle, { backgroundColor: rt.color + '18' }]}>
              <Ionicons name={rt.icon} size={20} color={rt.color} />
            </View>
            <View style={styles.recordContent}>
              <Text style={[styles.recordLabel, { color: colors.textPrimary }]}>{rt.label}</Text>
              <Text style={[styles.recordDetail, { color: colors.textTertiary }]}>{rt.detail}</Text>
            </View>
          </View>
        ))}

        {/* Empty state */}
        <View style={[styles.emptyState, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="document-text-outline" size={40} color={colors.textDisabled} />
          <Text style={[styles.emptyTitle, { color: colors.textSecondary }]}>No health records</Text>
          <Text style={[styles.emptyBody, { color: colors.textTertiary }]}>
            Health records and reminders will appear here once you add pets and start logging care events.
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
  scroll: {
    padding: Layout.screenPaddingHorizontal,
    paddingBottom: Spacing[10],
    gap: Spacing[3],
  },
  heroCard: {
    borderRadius: Layout.cardBorderRadius,
    padding: Spacing[6],
    overflow: 'hidden',
    marginBottom: Spacing[1],
  },
  heroIcon: { position: 'absolute', right: Spacing[3], top: Spacing[3] },
  heroTitle: { fontSize: FontSize['2xl'], fontWeight: FontWeight.bold, color: '#fff', marginBottom: Spacing[1] },
  heroSubtitle: { fontSize: FontSize.sm, color: 'rgba(255,255,255,0.85)', lineHeight: 20 },
  reminderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing[4],
    borderRadius: Layout.cardBorderRadiusSm,
    borderWidth: 1,
    gap: Spacing[3],
  },
  reminderIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reminderContent: { flex: 1 },
  reminderTitle: { fontSize: FontSize.base, fontWeight: FontWeight.semibold },
  reminderSubtitle: { fontSize: FontSize.xs, lineHeight: 16, marginTop: 2 },
  sectionLabel: { fontSize: FontSize.xs, fontWeight: FontWeight.semibold, letterSpacing: 0.8, marginTop: Spacing[1] },
  recordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing[3],
    borderRadius: Layout.cardBorderRadiusSm,
    borderWidth: 1,
    gap: Spacing[3],
  },
  recordIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordContent: { flex: 1 },
  recordLabel: { fontSize: FontSize.sm, fontWeight: FontWeight.semibold },
  recordDetail: { fontSize: FontSize.xs, marginTop: 1 },
  emptyState: {
    borderRadius: Layout.cardBorderRadius,
    borderWidth: 1,
    borderStyle: 'dashed',
    padding: Spacing[6],
    alignItems: 'center',
    gap: Spacing[3],
    marginTop: Spacing[1],
  },
  emptyTitle: { fontSize: FontSize.base, fontWeight: FontWeight.semibold },
  emptyBody: { fontSize: FontSize.sm, textAlign: 'center', lineHeight: 20 },
});
