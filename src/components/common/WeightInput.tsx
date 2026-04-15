import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { FontSize, FontWeight, Spacing, BorderRadius } from '../../constants';

interface Props {
  value: string;
  unit: 'kg' | 'lbs';
  onChangeValue: (v: string) => void;
  onChangeUnit: (u: 'kg' | 'lbs') => void;
  error?: string | null;
}

export function WeightInput({ value, unit, onChangeValue, onChangeUnit, error }: Props) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>Weight</Text>
      <View style={styles.row}>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colors.surface,
              color: colors.textPrimary,
              borderColor: error ? colors.error : colors.border,
            },
          ]}
          placeholder="0.0"
          placeholderTextColor={colors.textDisabled}
          keyboardType="decimal-pad"
          value={value}
          onChangeText={onChangeValue}
        />
        <View style={styles.unitToggle}>
          {(['kg', 'lbs'] as const).map((u) => {
            const active = unit === u;
            return (
              <TouchableOpacity
                key={u}
                style={[
                  styles.unitBtn,
                  {
                    backgroundColor: active ? colors.primary : colors.surface,
                    borderColor: active ? colors.primary : colors.border,
                  },
                ]}
                activeOpacity={0.7}
                onPress={() => onChangeUnit(u)}
              >
                <Text
                  style={[
                    styles.unitText,
                    { color: active ? '#fff' : colors.textSecondary },
                  ]}
                >
                  {u}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
      {error ? (
        <Text style={[styles.error, { color: colors.error }]}>{error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing[1] },
  label: { fontSize: FontSize.sm, fontWeight: FontWeight.medium },
  row: { flexDirection: 'row', gap: Spacing[2] },
  input: {
    flex: 1,
    height: 52,
    borderWidth: 1.5,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing[4],
    fontSize: FontSize.base,
  },
  unitToggle: { flexDirection: 'row', gap: 0 },
  unitBtn: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderRadius: BorderRadius.md,
  },
  unitText: { fontSize: FontSize.sm, fontWeight: FontWeight.semibold },
  error: { fontSize: FontSize.xs, marginLeft: Spacing[1] },
});
