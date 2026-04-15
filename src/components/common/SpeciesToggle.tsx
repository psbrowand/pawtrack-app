import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { FontSize, FontWeight, Spacing, BorderRadius } from '../../constants';
import type { PetSpecies } from '../../types/models';

interface Props {
  value: PetSpecies;
  onChange: (species: PetSpecies) => void;
}

const OPTIONS: { species: PetSpecies; label: string; icon: React.ComponentProps<typeof Ionicons>['name'] }[] = [
  { species: 'dog', label: 'Dog', icon: 'paw' },
  { species: 'cat', label: 'Cat', icon: 'paw-outline' },
];

export function SpeciesToggle({ value, onChange }: Props) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>Species *</Text>
      <View style={styles.row}>
        {OPTIONS.map(({ species, label, icon }) => {
          const active = value === species;
          return (
            <TouchableOpacity
              key={species}
              style={[
                styles.option,
                {
                  backgroundColor: active ? colors.primary : colors.surface,
                  borderColor: active ? colors.primary : colors.border,
                },
              ]}
              activeOpacity={0.7}
              onPress={() => onChange(species)}
            >
              <Ionicons
                name={icon}
                size={20}
                color={active ? '#fff' : colors.textSecondary}
              />
              <Text
                style={[
                  styles.optionLabel,
                  { color: active ? '#fff' : colors.textPrimary },
                ]}
              >
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing[1] },
  label: { fontSize: FontSize.sm, fontWeight: FontWeight.medium },
  row: { flexDirection: 'row', gap: Spacing[3] },
  option: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing[2],
    height: 52,
    borderWidth: 1.5,
    borderRadius: BorderRadius.md,
  },
  optionLabel: { fontSize: FontSize.base, fontWeight: FontWeight.semibold },
});
