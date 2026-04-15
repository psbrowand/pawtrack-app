import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { Spacing, Layout, FontSize, FontWeight } from '../../constants';
import type { ProfileScreenProps } from '../../types/navigation';

type MenuItem = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  sublabel: string;
  color: string;
};

const MENU_ITEMS: MenuItem[] = [
  { icon: 'settings-outline', label: 'Settings', sublabel: 'Preferences, units, notifications', color: '#607D8B' },
  { icon: 'color-palette-outline', label: 'Appearance', sublabel: 'Theme, color, display density', color: '#7B1FA2' },
  { icon: 'cloud-upload-outline', label: 'Backup & Sync', sublabel: 'Export data, iCloud / Google Drive', color: '#1976D2' },
  { icon: 'notifications-outline', label: 'Notifications', sublabel: 'Reminders, activity alerts', color: '#F57C00' },
  { icon: 'shield-outline', label: 'Privacy & Security', sublabel: 'Data handling and permissions', color: '#2D6A4F' },
  { icon: 'information-circle-outline', label: 'About PawTrack', sublabel: 'Version, licenses, credits', color: '#039BE5' },
];

export function ProfileHome({ navigation }: ProfileScreenProps<'ProfileHome'>) {
  const { colors } = useTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { borderBottomColor: colors.divider }]}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Profile</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* User avatar card */}
        <View style={[styles.profileCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Ionicons name="person" size={36} color="#fff" />
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: colors.textPrimary }]}>Sam Browand</Text>
            <Text style={[styles.profileMeta, { color: colors.textTertiary }]}>
              0 pets  ·  0 activities  ·  0 records
            </Text>
          </View>
          <TouchableOpacity style={[styles.editBtn, { borderColor: colors.border }]}>
            <Ionicons name="pencil-outline" size={18} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Hero */}
        <View style={[styles.heroCard, { backgroundColor: colors.primary }]}>
          <Ionicons name="person-circle-outline" size={36} color="rgba(255,255,255,0.3)" style={styles.heroIcon} />
          <Text style={styles.heroTitle}>Profile</Text>
          <Text style={styles.heroSubtitle}>
            Manage your account, customize the app's appearance, configure notifications, and export your pet data.
          </Text>
        </View>

        {/* Menu */}
        <View style={[styles.menuCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {MENU_ITEMS.map((item, i) => (
            <React.Fragment key={item.label}>
              <TouchableOpacity style={styles.menuRow} activeOpacity={0.7}>
                <View style={[styles.menuIconCircle, { backgroundColor: item.color + '18' }]}>
                  <Ionicons name={item.icon} size={20} color={item.color} />
                </View>
                <View style={styles.menuContent}>
                  <Text style={[styles.menuLabel, { color: colors.textPrimary }]}>{item.label}</Text>
                  <Text style={[styles.menuSublabel, { color: colors.textTertiary }]}>{item.sublabel}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textDisabled} />
              </TouchableOpacity>
              {i < MENU_ITEMS.length - 1 && (
                <View style={[styles.divider, { backgroundColor: colors.divider }]} />
              )}
            </React.Fragment>
          ))}
        </View>

        <Text style={[styles.versionText, { color: colors.textDisabled }]}>
          PawTrack v1.0.0 — Phase 1 Foundation
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    paddingHorizontal: Layout.screenPaddingHorizontal,
    paddingVertical: Spacing[4],
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  title: { fontSize: FontSize['2xl'], fontWeight: FontWeight.bold },
  scroll: {
    padding: Layout.screenPaddingHorizontal,
    paddingBottom: Spacing[10],
    gap: Spacing[4],
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing[4],
    borderRadius: Layout.cardBorderRadius,
    borderWidth: 1,
    gap: Spacing[3],
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: { flex: 1 },
  profileName: { fontSize: FontSize.lg, fontWeight: FontWeight.bold },
  profileMeta: { fontSize: FontSize.xs, marginTop: 4 },
  editBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCard: {
    borderRadius: Layout.cardBorderRadius,
    padding: Spacing[5],
    overflow: 'hidden',
  },
  heroIcon: { position: 'absolute', right: Spacing[3], top: Spacing[3] },
  heroTitle: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: '#fff', marginBottom: Spacing[1] },
  heroSubtitle: { fontSize: FontSize.sm, color: 'rgba(255,255,255,0.85)', lineHeight: 20 },
  menuCard: {
    borderRadius: Layout.cardBorderRadius,
    borderWidth: 1,
    overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing[4],
    gap: Spacing[3],
  },
  menuIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuContent: { flex: 1 },
  menuLabel: { fontSize: FontSize.base, fontWeight: FontWeight.medium },
  menuSublabel: { fontSize: FontSize.xs, marginTop: 2 },
  divider: { height: StyleSheet.hairlineWidth, marginLeft: Spacing[4] + 40 + Spacing[3] },
  versionText: { fontSize: FontSize.xs, textAlign: 'center' },
});
