import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { Spacing, Layout, FontSize, FontWeight, Shadow, BorderRadius } from '../../constants';
import { PetAvatar } from '../../components/common/PetAvatar';
import { usePetsStore } from '../../store';
import { formatAge, speciesLabel } from '../../utils/pet';
import type { Pet } from '../../types/models';
import type { PetsScreenProps } from '../../types/navigation';

export function PetsList({ navigation }: PetsScreenProps<'PetsList'>) {
  const { colors } = useTheme();
  const pets = usePetsStore((s) => s.pets);

  const renderCard = ({ item }: { item: Pet }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }, Shadow.sm]}
      activeOpacity={0.7}
      onPress={() => navigation.navigate('PetDetail', { petId: item.id })}
    >
      <PetAvatar uri={item.photoUri} species={item.species} size={56} />
      <View style={styles.cardInfo}>
        <Text style={[styles.cardName, { color: colors.textPrimary }]}>{item.name}</Text>
        <Text style={[styles.cardBreed, { color: colors.textSecondary }]}>
          {item.breed ?? speciesLabel(item.species)}
        </Text>
        <Text style={[styles.cardAge, { color: colors.textTertiary }]}>
          {formatAge(item.dateOfBirth)}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.textDisabled} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.divider }]}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>My Pets</Text>
        {pets.length > 0 && (
          <TouchableOpacity
            style={[styles.headerAddBtn, { backgroundColor: colors.primary }]}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('PetAdd')}
          >
            <Ionicons name="add" size={22} color="#fff" />
          </TouchableOpacity>
        )}
      </View>

      {pets.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={[styles.emptyCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={[styles.emptyIconCircle, { backgroundColor: colors.primaryContainer }]}>
              <Ionicons name="paw" size={48} color={colors.primary} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>No pets yet</Text>
            <Text style={[styles.emptyBody, { color: colors.textTertiary }]}>
              Add your first pet to start tracking their health, activities, and care reminders.
            </Text>
            <TouchableOpacity
              style={[styles.emptyCta, { backgroundColor: colors.primary }]}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('PetAdd')}
            >
              <Ionicons name="add-circle-outline" size={20} color="#fff" />
              <Text style={styles.emptyCtaText}>Add Your First Pet</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <FlatList
          data={pets}
          keyExtractor={(item) => item.id}
          renderItem={renderCard}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* FAB — shown only when pets exist (empty state has its own CTA) */}
      {pets.length > 0 && (
        <TouchableOpacity
          style={[styles.fab, { backgroundColor: colors.primary }, Shadow.md]}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('PetAdd')}
        >
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      )}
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
  headerAddBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    padding: Layout.screenPaddingHorizontal,
    paddingBottom: Spacing[10] + 60, // extra room for FAB
    gap: Spacing[3],
  },

  // ── Pet card ───────────────────────────────────────────────────────────────
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Layout.cardBorderRadius,
    borderWidth: 1,
    padding: Spacing[3],
    gap: Spacing[3],
  },
  cardInfo: { flex: 1, gap: 2 },
  cardName: { fontSize: FontSize.base, fontWeight: FontWeight.bold },
  cardBreed: { fontSize: FontSize.sm },
  cardAge: { fontSize: FontSize.xs },

  // ── Empty state ────────────────────────────────────────────────────────────
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: Layout.screenPaddingHorizontal,
  },
  emptyCard: {
    borderRadius: Layout.cardBorderRadius,
    borderWidth: 1,
    borderStyle: 'dashed',
    padding: Spacing[6],
    alignItems: 'center',
    gap: Spacing[3],
  },
  emptyIconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold },
  emptyBody: { fontSize: FontSize.sm, textAlign: 'center', lineHeight: 20 },
  emptyCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing[2],
    height: 48,
    paddingHorizontal: Spacing[5],
    borderRadius: BorderRadius.md,
    marginTop: Spacing[2],
  },
  emptyCtaText: { fontSize: FontSize.base, fontWeight: FontWeight.bold, color: '#fff' },

  // ── FAB ────────────────────────────────────────────────────────────────────
  fab: {
    position: 'absolute',
    right: Layout.screenPaddingHorizontal,
    bottom: Spacing[6],
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
