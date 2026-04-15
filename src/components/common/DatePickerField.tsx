import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Modal,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { FontSize, FontWeight, Spacing, BorderRadius, Shadow } from '../../constants';

interface Props {
  label: string;
  value: string | null;       // YYYY-MM-DD
  onChange: (date: string | null) => void;
  error?: string | null;
  maximumDate?: Date;
}

function formatDisplay(isoDate: string | null): string {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-');
  return `${m}/${d}/${y}`;
}

function parseInput(text: string): string | null {
  // Accept MM/DD/YYYY or YYYY-MM-DD
  const slashMatch = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (slashMatch) {
    const [, m, d, y] = slashMatch;
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
  }
  const isoMatch = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) return text;
  return null;
}

export function DatePickerField({ label, value, onChange, error, maximumDate }: Props) {
  const { colors } = useTheme();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(formatDisplay(value));
  const [draftError, setDraftError] = useState<string | null>(null);

  const handleOpen = () => {
    setDraft(formatDisplay(value));
    setDraftError(null);
    setOpen(true);
  };

  const handleSave = () => {
    if (!draft.trim()) {
      onChange(null);
      setOpen(false);
      return;
    }
    const parsed = parseInput(draft.trim());
    if (!parsed) {
      setDraftError('Use MM/DD/YYYY format');
      return;
    }
    const d = new Date(parsed);
    if (isNaN(d.getTime())) {
      setDraftError('Invalid date');
      return;
    }
    if (maximumDate && d > maximumDate) {
      setDraftError('Date cannot be in the future');
      return;
    }
    onChange(parsed);
    setOpen(false);
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
      <TouchableOpacity
        style={[
          styles.trigger,
          {
            backgroundColor: colors.surface,
            borderColor: error ? colors.error : colors.border,
          },
        ]}
        activeOpacity={0.7}
        onPress={handleOpen}
      >
        <Text
          style={[
            styles.triggerText,
            { color: value ? colors.textPrimary : colors.textDisabled },
          ]}
        >
          {value ? formatDisplay(value) : 'MM/DD/YYYY'}
        </Text>
        <Ionicons name="calendar-outline" size={18} color={colors.textTertiary} />
      </TouchableOpacity>
      {error ? (
        <Text style={[styles.error, { color: colors.error }]}>{error}</Text>
      ) : null}

      <Modal visible={open} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={[styles.dialog, { backgroundColor: colors.background }, Shadow.lg]}>
            <Text style={[styles.dialogTitle, { color: colors.textPrimary }]}>{label}</Text>
            <TextInput
              style={[
                styles.dialogInput,
                {
                  backgroundColor: colors.surface,
                  color: colors.textPrimary,
                  borderColor: draftError ? colors.error : colors.border,
                },
              ]}
              placeholder="MM/DD/YYYY"
              placeholderTextColor={colors.textDisabled}
              value={draft}
              onChangeText={(t) => { setDraft(t); setDraftError(null); }}
              keyboardType="numbers-and-punctuation"
              autoFocus
            />
            {draftError ? (
              <Text style={[styles.error, { color: colors.error }]}>{draftError}</Text>
            ) : null}
            <View style={styles.dialogActions}>
              <TouchableOpacity
                style={[styles.dialogBtn, { borderColor: colors.border }]}
                onPress={() => setOpen(false)}
              >
                <Text style={{ color: colors.textSecondary, fontWeight: FontWeight.medium }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.dialogBtn, { backgroundColor: colors.primary }]}
                onPress={handleSave}
              >
                <Text style={{ color: '#fff', fontWeight: FontWeight.semibold }}>Done</Text>
              </TouchableOpacity>
            </View>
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
  error: { fontSize: FontSize.xs, marginLeft: Spacing[1] },

  overlay: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.4)', padding: Spacing[6] },
  dialog: { width: '100%', borderRadius: 16, padding: Spacing[5], gap: Spacing[3] },
  dialogTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold },
  dialogInput: {
    height: 52,
    borderWidth: 1.5,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing[4],
    fontSize: FontSize.lg,
    letterSpacing: 1,
  },
  dialogActions: { flexDirection: 'row', gap: Spacing[3], marginTop: Spacing[1] },
  dialogBtn: {
    flex: 1,
    height: 48,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
