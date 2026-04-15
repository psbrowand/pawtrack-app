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
import { usePetsStore, selectPetById } from '../../store';
import { lbsToKg, kgToLbs } from '../../utils/pet';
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

export function PetEdit({ navigation, route }: PetsScreenProps<'PetEdit'>) {
  const { colors } = useTheme();
  const { petId } = route.params;
  const pet = usePetsStore(selectPetById(petId));
  const updatePet = usePetsStore((s) => s.updatePet);

  const defaultUnit: 'kg' | 'lbs' = 'lbs';

  const [form, setForm] = useState<FormState>(() => {
    if (!pet) return { name: '', species: 'dog', breed: null, sex: 'unknown', dateOfBirth: null, weightValue: '', weightUnit: defaultUnit, photoUri: null, colorMarkings: '', microchipId: '' };
    const displayWeight = pet.weightKg != null
      ? (defaultUnit === 'lbs' ? kgToLbs(pet.weightKg).toFixed(1) : pet.weightKg.toFixed(1))
      : '';
    return {
      name: pet.name,
      species: pet.species,
      breed: pet.breed,
      sex: pet.sex,
      dateOfBirth: pet.dateOfBirth,
      weightValue: displayWeight,
      weightUnit: defaultUnit,
      photoUri: pet.photoUri,
      colorMarkings: pet.colorMarkings ?? '',
      microchipId: pet.microchipId ?? '',
    };
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);

  const set = useCallback(
    <K extends keyof FormState>(key: K, value: FormState[K]) => {
      setForm((prev) => ({ ...prev, [key]: value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    },
    [],
  );

  if (!pet) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: colors.textSecondary }}>Pet not found</Text>
        </View>
      </SafeAreaView>
    );
  }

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

      updatePet(petId, {
        name: form.name.trim(),
        species: form.species,
        breed: form.breed,
        sex: form.sex,
        dateOfBirth: form.dateOfBirth,
        weightKg,
        colorMarkings: form.colorMarkings.trim() || null,
        photoUri: form.photoUri,
        microchipId: form.microchipId.trim() || null,
      });

      navigation.goBack();
    } catch (err) {
      console.error('[PetEdit] save failed:', err);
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
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Edit {pet.name}</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <PhotoPicker
            uri={form.photoUri}
            species={form.species}
            onPhotoSelected={(uri) => set('photoUri', uri)}
            onPhotoRemoved={() => set('photoUri', null)}
          />
          <SpeciesToggle
            value={form.species}
            onChange={(s) => { set('species', s); set('breed', null); }}
          />
          <FormField
            label="Name"
            required
            value={form.name}
            onChangeText={(v) => set('name', v)}
            error={errors.name}
            autoCapitalize="words"
          />
          <BreedPicker species={form.species} value={form.breed} onChange={(b) => set('breed', b)} />
          <View style={styles.sexRow}>
            <Text style={[styles.label, { color: colors.textSecondary }]}>Sex</Text>
            <View style={styles.sexOptions}>
              {(['male', 'female', 'unknown'] as PetSex[]).map((s) => {
                const active = form.sex === s;
                return (
                  <TouchableOpacity
                    key={s}
                    style={[styles.sexChip, { backgroundColor: active ? colors.primary : colors.surface, borderColor: active ? colors.primary : colors.border }]}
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
          <DatePickerField label="Date of Birth" value={form.dateOfBirth} onChange={(d) => set('dateOfBirth', d)} maximumDate={new Date()} />
          <WeightInput value={form.weightValue} unit={form.weightUnit} onChangeValue={(v) => set('weightValue', v)} onChangeUnit={(u) => set('weightUnit', u)} error={errors.weight} />
          <FormField label="Color / Markings" value={form.colorMarkings} onChangeText={(v) => set('colorMarkings', v)} />
          <FormField label="Microchip ID" value={form.microchipId} onChangeText={(v) => set('microchipId', v)} />
        </ScrollView>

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
                <Text style={styles.saveBtnText}>Save Changes</Text>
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
