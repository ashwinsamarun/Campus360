import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Switch } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import { useRoleAccent } from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import { GlassInfoCard, GlassListCard } from '../../components/CelestialGlass';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import ProfileIdentityHeader from '../../components/ProfileIdentityHeader';
import GlassConfirmDialog from '../../components/GlassConfirmDialog';
import { triggerHaptic } from '../../utils/haptics';

export default function AdminSettingsScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const roleAccent = useRoleAccent('admin');
  const { logout, showToast } = useApp();
  const [signOutDialogVisible, setSignOutDialogVisible] = useState(false);

  return (
    <View style={styles.container}>
      <AppHeader title="System Settings" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ProfileIdentityHeader
          overrideRole="admin"
          iconName="shield-checkmark"
          name="System Administrator"
          pillText="ACADEMIC REGULATIONS"
          subtitle="Academic Regulations 2024–26 • Grading Standard: 10.0 Scale"
          metrics={[
            { value: '75.0%', label: 'Statutory Quorum', color: colors.emerald },
            { value: '65.0%', label: 'Condonation Floor', color: roleAccent.color },
            { value: '50 Marks', label: 'CIA Max Marks', color: colors.textPrimary },
          ]}
        />

        <GlassListCard borderRadius={22} padding={18} style={styles.noteCard}>
          <View style={styles.noteHeader}>
            <Ionicons name="shield-outline" size={17} color={roleAccent.color} />
            <Text style={[styles.noteTitle, { color: colors.textPrimary }]}>
              Active Institutional Authority
            </Text>
          </View>
          <Text style={[styles.noteBody, { color: colors.textSecondary }]}>
            System Administrator • Academic Regulations 2024–26. Sign out to change role.
          </Text>
        </GlassListCard>

        <GlassSectionHeader title="System Configuration & Governance" />

        <GlassInfoCard borderRadius={22} padding={0} style={styles.menuCard}>
          <View style={styles.menuRow}>
            <View style={styles.menuLeft}>
              <View style={[styles.iconBox, { backgroundColor: roleAccent.soft }]}>
                <Ionicons
                  name={isDark ? 'moon-outline' : 'sunny-outline'}
                  size={20}
                  color={roleAccent.color}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.menuTitle, { color: colors.textPrimary }]}>
                  Dark Theme (Celestial Night)
                </Text>
                <Text style={[styles.menuSub, { color: colors.textMuted }]}>
                  Celestial Midnight Glass & Gold
                </Text>
              </View>
            </View>
            <Switch
              value={isDark}
              onValueChange={() => {
                triggerHaptic('selection');
                toggleTheme();
              }}
              trackColor={{ false: 'rgba(148, 163, 184, 0.35)', true: roleAccent.color }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={[styles.rowDivider, { backgroundColor: colors.glassBorderSubtle }]} />

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Export Examination Calendar"
            style={({ pressed }) => [styles.menuRow, pressed && { opacity: 0.78 }]}
            onPress={() => {
              triggerHaptic('success');
              showToast('Controller of Examinations (CoE) calendar exported');
            }}
          >
            <View style={styles.menuLeft}>
              <View style={[styles.iconBox, { backgroundColor: colors.successBg }]}>
                <MaterialIcons name="event-available" size={20} color={colors.emerald} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.menuTitle, { color: colors.textPrimary }]}>
                  Examination Calendar
                </Text>
                <Text style={[styles.menuSub, { color: colors.textMuted }]}>
                  Odd Semester Mid & End Terms
                </Text>
              </View>
            </View>
            <Ionicons name="download-outline" size={18} color={colors.textMuted} />
          </Pressable>
        </GlassInfoCard>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Trigger CoE Marks Emergency Seal"
          style={({ pressed }) => [
            styles.freezeBtn,
            {
              backgroundColor: colors.warningBg,
              borderColor: colors.warningBorder,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
          onPress={() => {
            triggerHaptic('warning');
            showToast('Emergency Lock triggered across all active faculty marksheets');
          }}
        >
          <MaterialIcons name="lock" size={18} color={colors.amber} />
          <Text style={[styles.freezeBtnText, { color: colors.warningText }]}>
            CoE Marks Emergency Seal
          </Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Sign Out of Lumos"
          style={({ pressed }) => [
            styles.logoutBtn,
            {
              backgroundColor: colors.dangerBg,
              borderColor: colors.dangerBorder,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
          onPress={() => setSignOutDialogVisible(true)}
        >
          <Ionicons name="log-out-outline" size={20} color={colors.danger} />
          <Text style={[styles.logoutText, { color: colors.danger }]}>Sign Out of Lumos</Text>
        </Pressable>
      </ScrollView>

      <GlassConfirmDialog
        visible={signOutDialogVisible}
        onCancel={() => setSignOutDialogVisible(false)}
        onConfirm={() => {
          setSignOutDialogVisible(false);
          logout();
        }}
        title="Sign Out of Lumos?"
        message="You are signed in as System Administrator. Signing out will lock this governance console until you log in again."
        confirmLabel="Sign Out"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 115 },
  noteCard: { marginBottom: 18 },
  noteHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  noteTitle: { fontSize: 15, fontWeight: '700' },
  noteBody: { fontSize: 12.5, lineHeight: 18 },
  menuCard: { marginBottom: 18, overflow: 'hidden' },
  menuRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14 },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1, paddingRight: 8 },
  iconBox: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  menuTitle: { fontSize: 13.5, fontWeight: '700' },
  menuSub: { fontSize: 11, marginTop: 1 },
  rowDivider: { height: 1, marginHorizontal: 14 },
  freezeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 9999,
    borderWidth: 1,
    gap: 8,
    marginBottom: 12,
  },
  freezeBtnText: { fontSize: 13.5, fontWeight: '700' },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 9999,
    borderWidth: 1,
    gap: 8,
  },
  logoutText: { fontSize: 14, fontWeight: '700' },
});
