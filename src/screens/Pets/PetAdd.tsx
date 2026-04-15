import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { Spacing, Layout, FontSize, FontWeight, BorderRadius } from '../../constants';
import { FormField } from '../../components/common/FormField';
import { SpeciesToggle } from '../../components/common/SpeciesToggle';
import { BreedPicker } from '../../components/common/BreedPicker';
import { PhotoPicker } from '../../components/common/PhotoPicker';
import { WeightInput } from '../../components/common/WeightInput';
import { DatePickerField } from '../../components/common/DatePickerField';
import { usePetsStore } from '../../store';
import { lbsToKg } from '../../utils/pet';
import type { PetsScreenProps } from '../../types/navigation';
import type { PetSpecies, PetSex } from '../../types/models';

interface FormState {
  name: string;
  species: PetSpecies;
  breed: string | null;
  sex: PetSex;
  dateOfBirth: string | null;
  weightValue: string;
  weightUnit: 'kg' | 'lbs';
  photoUri: string | null;
  colorMarkings: string;
  microchipId: string;
}

interface FormErrors {
  name?: string;
  weight?: string;
}

const INITIAL: FormState = {
  name: '',
  species: 'dog',
  breed: null,
  sex: 'unknown',
  dateOfBirth: null,
  weightValue: '',
  weightUnit: 'lbs',
  photoUri: null,
  colorMarkings: '',
  microchipId: '',
};

export function PetAdd({ navigation }: PetsScreenProps<'PetAdd'>) {
  const { colors } = useTheme();
  const addPet = usePetsStore((s) => s.addPet);

  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);

  const set = useCallback(
    <K extends keyof FormState>(key: K, value: FormState[K]) => {
      setForm((prev) => ({ ...prev, [key]: value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    },
    [],
  );

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (form.weightValue && isNaN(parseFloat(form.weightValue)))
      errs.weight = 'Enter a valid number';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    setSaving(true);
    try {
      let weightKg: number | null = null;
      if (form.weightValue) {
        const raw = parseFloat(form.weightValue);
        weightKg = form.weightUnit === 'lbs' ? lbsToKg(raw) : raw;
      }

      addPet({
        name: form.name.trim(),
        species: form.species,
        breed: form.breed,
        sex: form.sex,
        dateOfBirth: form.dateOfBirth,
        weightKg,
        colorMarkings: form.colorMarkings.trim() || null,
        photoUri: form.photoUri,
        microchipId: form.microchipId.trim() || null,
        isArchived: false,
      });

      navigation.goBack();
    } catch (err) {
      console.error('[PetAdd] save failed:', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: colors.divider }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={12}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Add Pet</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Photo */}
          <PhotoPicker
            uri={form.photoUri}
            species={form.species}
            onPhotoSelected={(uri) => set('photoUri', uri)}
            onPhotoRemoved={() => set('photoUri', null)}
          />

          {/* Species */}
          <SpeciesToggle
            value={form.species}
            onChange={(s) => {
              set('species', s);
              set('breed', null);
            }}
          />

          {/* Name */}
          <FormField
            label="Name"
            required
            placeholder="e.g. Buddy"
            value={form.name}
            onChangeText={(v) => set('name', v)}
            error={errors.name}
            autoCapitalize="words"
          />

          {/* Breed */}
          <BreedPicker
            species={form.species}
            value={form.breed}
            onChange={(b) => set('breed', b)}
          />

          {/* Sex */}
          <View style={styles.sexRow}>
            <Text style={[styles.label, { color: colors.textSecondary }]}>Sex</Text>
            <View style={styles.sexOptions}>
              {(['male', 'female', 'unknown'] as PetSex[]).map((s) => {
                const active = form.sex === s;
                return (
                  <TouchableOpacity
                    key={s}
                    style={[
                      styles.sexChip,
                      {
                        backgroundColor: active ? colors.primary : colors.surface,
                        borderColor: active ? colors.primary : colors.border,
                      },
                    ]}
                    onPress={() => set('sex', s)}
                  >
                    <Text style={{ color: active ? '#fff' : colors.textPrimary, fontSize: FontSize.sm, fontWeight: FontWeight.medium }}>
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Birthday */}
          <DatePickerField
            label="Date of Birth"
            value={form.dateOfBirth}
            onChange={(d) => set('dateOfBirth', d)}
            maximumDate={new Date()}
          />

          {/* Weight */}
          <WeightInput
            value={form.weightValue}
            unit={form.weightUnit}
            onChangeValue={(v) => set('weightValue', v)}
            onChangeUnit={(u) => set('weightUnit', u)}
            error={errors.weight}
          />

          {/* Color / Markings */}
          <FormField
            label="Color / Markings"
            placeholder="e.g. Black and tan"
            value={form.colorMarkings}
            onChangeText={(v) => set('colorMarkings', v)}
          />

          {/* Microchip */}
          <FormField
            label="Microchip ID"
            placeholder="Optional"
            value={form.microchipId}
            onChangeText={(v) => set('microchipId', v)}
          />
        </ScrollView>

        {/* Save button */}
        <View style={[styles.footer, { backgroundColor: colors.background, borderTopColor: colors.divider }]}>
          <TouchableOpacity
            style={[styles.saveBtn, { backgroundColor: colors.primary, opacity: saving ? 0.6 : 1 }]}
            activeOpacity={0.8}
            onPress={handleSave}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <>
                <Ionicons name="checkmark" size={20} color="#fff" />
                <Text style={styles.saveBtnText}>Save Pet</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenPaddingHorizontal,
    paddingVertical: Spacing[3],
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold },
  scroll: {
    padding: Layout.screenPaddingHorizontal,
    paddingBottom: Spacing[6],
    gap: Spacing[4],
  },
  label: { fontSize: FontSize.sm, fontWeight: FontWeight.medium },
  sexRow: { gap: Spacing[1] },
  sexOptions: { flexDirection: 'row', gap: Spacing[2] },
  sexChip: {
    flex: 1,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderRadius: BorderRadius.md,
  },
  footer: {
    padding: Layout.screenPaddingHorizontal,
    paddingBottom: Spacing[6],
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  saveBtn: {
    height: 54,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing[2],
  },
  saveBtnText: { fontSize: FontSize.base, fontWeight: FontWeight.bold, color: '#fff' },
});
