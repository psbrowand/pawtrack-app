import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { FontSize, FontWeight, Spacing, BorderRadius, Shadow } from '../../constants';
import { getBreedsForSpecies, filterBreeds } from '../../constants/breeds';

interface Props {
  species: string;
  value: string | null;
  onChange: (breed: string | null) => void;
}

export function BreedPicker({ species, value, onChange }: Props) {
  const { colors } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const allBreeds = useMemo(() => getBreedsForSpecies(species), [species]);
  const filtered = useMemo(() => filterBreeds(allBreeds, query), [allBreeds, query]);

  const hasBreeds = allBreeds.length > 0;

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>Breed</Text>
      <TouchableOpacity
        style={[
          styles.trigger,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            opacity: hasBreeds ? 1 : 0.5,
          },
        ]}
        activeOpacity={0.7}
        onPress={() => hasBreeds && setOpen(true)}
        disabled={!hasBreeds}
      >
        <Text
          style={[
            styles.triggerText,
            { color: value ? colors.textPrimary : colors.textDisabled },
          ]}
        >
          {value ?? (hasBreeds ? 'Select breed...' : 'N/A for this species')}
        </Text>
        <Ionicons name="chevron-down" size={18} color={colors.textTertiary} />
      </TouchableOpacity>

      <Modal visible={open} animationType="slide" transparent>
        <View style={styles.overlay}>
          <View style={[styles.sheet, { backgroundColor: colors.background }, Shadow.lg]}>
            {/* Header */}
            <View style={styles.sheetHeader}>
              <Text style={[styles.sheetTitle, { color: colors.textPrimary }]}>
                Select Breed
              </Text>
              <TouchableOpacity onPress={() => { setOpen(false); setQuery(''); }}>
                <Ionicons name="close" size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            {/* Search bar */}
            <View
              style={[
                styles.searchBar,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Ionicons name="search" size={18} color={colors.textTertiary} />
              <TextInput
                style={[styles.searchInput, { color: colors.textPrimary }]}
                placeholder="Search breeds..."
                placeholderTextColor={colors.textDisabled}
                value={query}
                onChangeText={setQuery}
                autoFocus
              />
              {query.length > 0 && (
                <TouchableOpacity onPress={() => setQuery('')}>
                  <Ionicons name="close-circle" size={18} color={colors.textTertiary} />
                </TouchableOpacity>
              )}
            </View>

            {/* Clear selection */}
            {value && (
              <TouchableOpacity
                style={[styles.clearRow, { borderBottomColor: colors.divider }]}
                onPress={() => { onChange(null); setOpen(false); setQuery(''); }}
              >
                <Ionicons name="close-circle-outline" size={18} color={colors.error} />
                <Text style={[styles.clearText, { color: colors.error }]}>Clear selection</Text>
              </TouchableOpacity>
            )}

            {/* Breed list */}
            <FlatList
              data={filtered}
              keyExtractor={(item) => item}
              keyboardShouldPersistTaps="handled"
              renderItem={({ item }) => {
                const selected = item === value;
                return (
                  <TouchableOpacity
                    style={[
                      styles.breedRow,
                      selected && { backgroundColor: colors.primaryContainer },
                    ]}
                    onPress={() => {
                      onChange(item);
                      setOpen(false);
                      setQuery('');
                    }}
                  >
                    <Text
                      style={[
                        styles.breedText,
                        { color: selected ? colors.primary : colors.textPrimary },
                      ]}
                    >
                      {item}
                    </Text>
                    {selected && (
                      <Ionicons name="checkmark" size={18} color={colors.primary} />
                    )}
                  </TouchableOpacity>
                );
              }}
              ListEmptyComponent={
                <View style={styles.emptyList}>
                  <Text style={{ color: colors.textTertiary }}>No breeds match "{query}"</Text>
                </View>
              }
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing[1] },
  label: { fontSize: FontSize.sm, fontWeight: FontWeight.medium },
  trigger: {
    height: 52,
    borderWidth: 1.5,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing[4],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  triggerText: { fontSize: FontSize.base, flex: 1 },

  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '75%',
    paddingBottom: 32,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing[4],
    paddingBottom: Spacing[2],
  },
  sheetTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing[4],
    marginBottom: Spacing[2],
    paddingHorizontal: Spacing[3],
    height: 44,
    borderWidth: 1,
    borderRadius: BorderRadius.md,
    gap: Spacing[2],
  },
  searchInput: { flex: 1, fontSize: FontSize.base, height: 44 },

  clearRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[2],
    paddingHorizontal: Spacing[4],
    paddingVertical: Spacing[3],
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  clearText: { fontSize: FontSize.sm, fontWeight: FontWeight.medium },

  breedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing[4],
    paddingVertical: Spacing[3],
  },
  breedText: { fontSize: FontSize.base },

  emptyList: { padding: Spacing[6], alignItems: 'center' },
});
