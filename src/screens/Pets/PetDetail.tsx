import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { Spacing, Layout, FontSize, FontWeight, Shadow, BorderRadius } from '../../constants';
import { PetAvatar } from '../../components/common/PetAvatar';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { usePetsStore, selectPetById } from '../../store';
import { formatAge, formatWeight, speciesLabel } from '../../utils/pet';
import type { PetsScreenProps } from '../../types/navigation';

type StatItem = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  value: string;
  color: string;
};

export function PetDetail({ navigation, route }: PetsScreenProps<'PetDetail'>) {
  const { colors } = useTheme();
  const { petId } = route.params;
  const pet = usePetsStore(selectPetById(petId));
  const archivePet = usePetsStore((s) => s.archivePet);
  const deletePet = usePetsStore((s) => s.deletePet);

  const [archiveVisible, setArchiveVisible] = useState(false);
  const [deleteVisible, setDeleteVisible] = useState(false);

  if (!pet) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
        <View style={styles.notFound}>
          <Ionicons name="alert-circle-outline" size={48} color={colors.textDisabled} />
          <Text style={{ color: colors.textSecondary, marginTop: Spacing[3] }}>Pet not found</Text>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: Spacing[4] }}>
            <Text style={{ color: colors.primary, fontWeight: FontWeight.semibold }}>Go back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const stats: StatItem[] = [
    { icon: 'calendar-outline', label: 'Age', value: formatAge(pet.dateOfBirth), color: '#1976D2' },
    { icon: 'scale-outline', label: 'Weight', value: formatWeight(pet.weightKg), color: '#7B1FA2' },
    { icon: 'male-female-outline', label: 'Sex', value: pet.sex.charAt(0).toUpperCase() + pet.sex.slice(1), color: '#F57C00' },
  ];

  const quickActions = [
    { icon: 'fitness-outline' as const, label: 'Log Activity', color: '#039BE5', onPress: () => {} },
    { icon: 'medical-outline' as const, label: 'Health Record', color: '#E53935', onPress: () => {} },
    { icon: 'notifications-outline' as const, label: 'Reminder', color: '#F57C00', onPress: () => {} },
  ];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.divider }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={12}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]} numberOfLines={1}>
          {pet.name}
        </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('PetEdit', { petId })}
          hitSlop={12}
        >
          <Ionicons name="pencil-outline" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Profile card */}
        <View style={[styles.profileCard, { backgroundColor: colors.surface, borderColor: colors.border }, Shadow.sm]}>
          <PetAvatar uri={pet.photoUri} species={pet.species} size={88} />
          <Text style={[styles.petName, { color: colors.textPrimary }]}>{pet.name}</Text>
          <Text style={[styles.petBreed, { color: colors.textSecondary }]}>
            {pet.breed ?? speciesLabel(pet.species)}
          </Text>

          {/* Stats */}
          <View style={styles.statsRow}>
            {stats.map((s) => (
              <View key={s.label} style={styles.statItem}>
                <View style={[styles.statIcon, { backgroundColor: s.color + '18' }]}>
                  <Ionicons name={s.icon} size={18} color={s.color} />
                </View>
                <Text style={[styles.statValue, { color: colors.textPrimary }]}>{s.value}</Text>
                <Text style={[styles.statLabel, { color: colors.textTertiary }]}>{s.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick actions */}
        <Text style={[styles.sectionLabel, { color: colors.textTertiary }]}>QUICK ACTIONS</Text>
        <View style={styles.actionsRow}>
          {quickActions.map((a) => (
            <TouchableOpacity
              key={a.label}
              style={[styles.actionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
              activeOpacity={0.7}
              onPress={a.onPress}
            >
              <View style={[styles.actionIcon, { backgroundColor: a.color + '18' }]}>
                <Ionicons name={a.icon} size={22} color={a.color} />
              </View>
              <Text style={[styles.actionLabel, { color: colors.textPrimary }]}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Info section */}
        <Text style={[styles.sectionLabel, { color: colors.textTertiary }]}>DETAILS</Text>
        <View style={[styles.detailCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {[
            { label: 'Species', value: speciesLabel(pet.species) },
            { label: 'Breed', value: pet.breed ?? '—' },
            { label: 'Date of Birth', value: pet.dateOfBirth ?? '—' },
            { label: 'Color / Markings', value: pet.colorMarkings ?? '—' },
            { label: 'Microchip ID', value: pet.microchipId ?? '—' },
          ].map((row, i, arr) => (
            <View key={row.label}>
              <View style={styles.detailRow}>
                <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>{row.label}</Text>
                <Text style={[styles.detailValue, { color: colors.textPrimary }]}>{row.value}</Text>
              </View>
              {i < arr.length - 1 && (
                <View style={[styles.divider, { backgroundColor: colors.divider }]} />
              )}
            </View>
          ))}
        </View>

        {/* Danger zone */}
        <Text style={[styles.sectionLabel, { color: colors.textTertiary }]}>MANAGE</Text>
        <View style={[styles.dangerCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <TouchableOpacity
            style={styles.dangerRow}
            onPress={() => setArchiveVisible(true)}
          >
            <Ionicons name="archive-outline" size={20} color={colors.textSecondary} />
            <Text style={[styles.dangerText, { color: colors.textPrimary }]}>Archive Pet</Text>
          </TouchableOpacity>
          <View style={[styles.divider, { backgroundColor: colors.divider }]} />
          <TouchableOpacity
            style={styles.dangerRow}
            onPress={() => setDeleteVisible(true)}
          >
            <Ionicons name="trash-outline" size={20} color={colors.error} />
            <Text style={[styles.dangerText, { color: colors.error }]}>Delete Pet</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Archive dialog */}
      <ConfirmDialog
        visible={archiveVisible}
        title="Archive Pet"
        message={`${pet.name} will be hidden from your pets list. You can restore them later.`}
        confirmLabel="Archive"
        icon="archive-outline"
        onConfirm={() => {
          archivePet(petId);
          setArchiveVisible(false);
          navigation.goBack();
        }}
        onCancel={() => setArchiveVisible(false)}
      />

      {/* Delete dialog */}
      <ConfirmDialog
        visible={deleteVisible}
        title="Delete Pet"
        message={`Permanently delete ${pet.name} and all their records? This cannot be undone.`}
        confirmLabel="Delete"
        destructive
        icon="trash-outline"
        onConfirm={() => {
          deletePet(petId);
          setDeleteVisible(false);
          navigation.goBack();
        }}
        onCancel={() => setDeleteVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenPaddingHorizontal,
    paddingVertical: Spacing[3],
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, flex: 1, textAlign: 'center', marginHorizontal: Spacing[3] },
  scroll: {
    padding: Layout.screenPaddingHorizontal,
    paddingBottom: Spacing[10],
    gap: Spacing[3],
  },

  profileCard: {
    borderRadius: Layout.cardBorderRadius,
    borderWidth: 1,
    padding: Spacing[5],
    alignItems: 'center',
    gap: Spacing[1],
  },
  petName: { fontSize: FontSize['2xl'], fontWeight: FontWeight.bold, marginTop: Spacing[2] },
  petBreed: { fontSize: FontSize.sm },
  statsRow: { flexDirection: 'row', marginTop: Spacing[4], gap: Spacing[4] },
  statItem: { alignItems: 'center', gap: Spacing[1] },
  statIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  statValue: { fontSize: FontSize.base, fontWeight: FontWeight.bold },
  statLabel: { fontSize: FontSize.xs },

  sectionLabel: { fontSize: FontSize.xs, fontWeight: FontWeight.semibold, letterSpacing: 0.8, marginTop: Spacing[2] },

  actionsRow: { flexDirection: 'row', gap: Spacing[3] },
  actionCard: {
    flex: 1,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    padding: Spacing[3],
    alignItems: 'center',
    gap: Spacing[2],
  },
  actionIcon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  actionLabel: { fontSize: FontSize.xs, fontWeight: FontWeight.medium, textAlign: 'center' },

  detailCard: {
    borderRadius: Layout.cardBorderRadius,
    borderWidth: 1,
    overflow: 'hidden',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing[4],
  },
  detailLabel: { fontSize: FontSize.sm },
  detailValue: { fontSize: FontSize.sm, fontWeight: FontWeight.medium },
  divider: { height: StyleSheet.hairlineWidth, marginLeft: Spacing[4] },

  dangerCard: {
    borderRadius: Layout.cardBorderRadius,
    borderWidth: 1,
    overflow: 'hidden',
  },
  dangerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
    padding: Spacing[4],
  },
  dangerText: { fontSize: FontSize.base, fontWeight: FontWeight.medium },
});
