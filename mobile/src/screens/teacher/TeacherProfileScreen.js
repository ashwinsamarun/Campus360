import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import { useRoleAccent } from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import { GlassInfoCard, GlassListCard } from '../../components/CelestialGlass';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import ProfileIdentityHeader from '../../components/ProfileIdentityHeader';
import GlassConfirmDialog from '../../components/GlassConfirmDialog';
import { triggerHaptic } from '../../utils/haptics';

export default function TeacherProfileScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const roleAccent = useRoleAccent();
  const { facultyProfile, role, logout, showToast } = useApp();

  const [pushNotifs, setPushNotifs] = useState(true);
  const [biometrics, setBiometrics] = useState(true);
  const [signOutDialogVisible, setSignOutDialogVisible] = useState(false);

  const isTutor = role === 'class_tutor';

  return (
    <View style={styles.container}>
      <AppHeader title="Faculty Dossier" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ProfileIdentityHeader
          avatar={facultyProfile.avatar}
          name={facultyProfile.name}
          pillText={
            isTutor
              ? 'ASSOCIATE PROFESSOR • CLASS TUTOR'
              : 'ASSOCIATE PROFESSOR • LH-302'
          }
          subtitle={`${facultyProfile.department}\nCabin LH-302 • Office Hours: 02:00 - 04:30 PM`}
          metrics={[
            { value: '3', label: 'Assigned Courses', color: roleAccent.color },
            { value: '142', label: 'Total Scholars', color: colors.emerald },
            { value: '88.6%', label: 'Batch Quorum', color: colors.emerald },
          ]}
        />

        {/* Info Summary Card matching reference stacked block */}
        <GlassListCard borderRadius={22} padding={18} style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <Ionicons name="briefcase-outline" size={17} color={roleAccent.color} />
            <Text style={[styles.infoTitle, { color: colors.textPrimary }]}>
              {isTutor ? 'Proctorial Office' : 'Academic Desk'}
            </Text>
          </View>
          <Text style={[styles.infoBody, { color: colors.textSecondary }]}>
            {facultyProfile.department} • Cabin LH-302 • Office Hours: 02:00 - 04:30 PM. Sign out below to switch workspace identity.
          </Text>
        </GlassListCard>

        <GlassSectionHeader title="Preferences & Security" />

        <GlassInfoCard borderRadius={22} padding={16} style={styles.settingsBox}>
          <View style={styles.settingRow}>
            <View style={styles.settingMeta}>
              <Ionicons
                name={isDark ? 'moon' : 'sunny'}
                size={20}
                color={roleAccent.color}
              />
              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text style={[styles.settingTitle, { color: colors.textPrimary }]}>
                  Dark Theme (Celestial Night)
                </Text>
                <Text style={[styles.settingSub, { color: colors.textMuted }]}>
                  Atmospheric night glass interface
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

          <View style={[styles.divider, { backgroundColor: colors.glassBorderSubtle }]} />

          <View style={styles.settingRow}>
            <View style={styles.settingMeta}>
              <Ionicons name="notifications-outline" size={20} color={roleAccent.color} />
              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text style={[styles.settingTitle, { color: colors.textPrimary }]}>
                  Quorum & Shortage Alerts
                </Text>
                <Text style={[styles.settingSub, { color: colors.textMuted }]}>
                  Real-time absent threshold alerts
                </Text>
              </View>
            </View>
            <Switch
              value={pushNotifs}
              onValueChange={(val) => {
                triggerHaptic('selection');
                setPushNotifs(val);
                showToast(`Shortage alerts ${val ? 'enabled' : 'disabled'}`);
              }}
              trackColor={{ false: 'rgba(148, 163, 184, 0.35)', true: colors.emerald }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={[styles.divider, { backgroundColor: colors.glassBorderSubtle }]} />

          <View style={styles.settingRow}>
            <View style={styles.settingMeta}>
              <Ionicons name="finger-print-outline" size={20} color={colors.emerald} />
              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text style={[styles.settingTitle, { color: colors.textPrimary }]}>
                  Biometric Session Lock
                </Text>
                <Text style={[styles.settingSub, { color: colors.textMuted }]}>
                  Protect CoE gradebook ledger access
                </Text>
              </View>
            </View>
            <Switch
              value={biometrics}
              onValueChange={(val) => {
                triggerHaptic('selection');
                setBiometrics(val);
                showToast(`Biometric lock ${val ? 'enabled' : 'disabled'}`);
              }}
              trackColor={{ false: 'rgba(148, 163, 184, 0.35)', true: colors.emerald }}
              thumbColor="#FFFFFF"
            />
          </View>
        </GlassInfoCard>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Sign Out and Switch Account"
          style={({ pressed }) => [
            styles.btnAction,
            {
              backgroundColor: colors.dangerBg,
              borderColor: colors.dangerBorder,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
          onPress={() => setSignOutDialogVisible(true)}
        >
          <Ionicons name="log-out-outline" size={18} color={colors.danger} />
          <Text style={[styles.btnActionText, { color: colors.danger }]}>
            Sign Out / Switch Account
          </Text>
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
        message={`You are signed in as ${isTutor ? 'Class Tutor' : 'Subject Teacher'}. Signing out clears your current session so you can log in or switch roles.`}
        confirmLabel="Sign Out"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 115 },
  infoCard: { marginBottom: 18 },
  infoHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  infoTitle: { fontSize: 15, fontWeight: '700' },
  infoBody: { fontSize: 12.5, lineHeight: 18 },
  divider: { height: 1, marginVertical: 12 },
  settingsBox: { marginBottom: 18 },
  settingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 4 },
  settingMeta: { flexDirection: 'row', alignItems: 'center', flex: 1, paddingRight: 10 },
  settingTitle: { fontSize: 13.5, fontWeight: '700' },
  settingSub: { fontSize: 11, marginTop: 1 },
  btnAction: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 14, borderRadius: 9999, borderWidth: 1, gap: 8 },
  btnActionText: { fontSize: 13.5, fontWeight: '700' },
});
