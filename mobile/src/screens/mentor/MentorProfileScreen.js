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
import { localAssets } from '../../constants/mockData';
import { triggerHaptic } from '../../utils/haptics';

export default function MentorProfileScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const roleAccent = useRoleAccent('mentor');
  const { logout, showToast } = useApp();
  const [signOutDialogVisible, setSignOutDialogVisible] = useState(false);

  return (
    <View style={styles.container}>
      <AppHeader title="Mentor Profile" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ProfileIdentityHeader
          overrideRole="mentor"
          avatar={localAssets.mentorKuruvilla}
          name="Dr. Abraham Kuruvilla"
          pillText="Associate Professor & Research Guide"
          subtitle="Dept. of Computer Science & Engineering"
          metrics={[
            { value: 'LH-302', label: 'Cabin', color: colors.textPrimary },
            { value: '03–05 PM', label: 'Office Hours', color: roleAccent.color },
            { value: '18 Scholars', label: 'Mentees', color: colors.emerald },
          ]}
        />

        <GlassListCard borderRadius={22} padding={18} style={styles.noteCard}>
          <View style={styles.noteHeader}>
            <Ionicons name="person-outline" size={17} color={roleAccent.color} />
            <Text style={[styles.noteTitle, { color: colors.textPrimary }]}>
              Active Institutional Profile
            </Text>
          </View>
          <Text style={[styles.noteBody, { color: colors.textSecondary }]}>
            Faculty Mentor • Office Hours 03:00 - 05:00 PM at Cabin LH-302. Sign out to change role.
          </Text>
        </GlassListCard>

        <GlassSectionHeader title="Institutional Workspace" />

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
                  Celestial Midnight Glass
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
            accessibilityLabel="Download Proctorship Manual PDF"
            style={({ pressed }) => [styles.menuRow, pressed && { opacity: 0.78 }]}
            onPress={() => {
              triggerHaptic('success');
              showToast('Proctorship Manual downloaded to device');
            }}
          >
            <View style={styles.menuLeft}>
              <View style={[styles.iconBox, { backgroundColor: colors.successBg }]}>
                <MaterialIcons name="menu-book" size={20} color={colors.emerald} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.menuTitle, { color: colors.textPrimary }]}>
                  Proctorship Manual (PDF)
                </Text>
                <Text style={[styles.menuSub, { color: colors.textMuted }]}>
                  Academic Regulations 2024–26
                </Text>
              </View>
            </View>
            <Ionicons name="download-outline" size={18} color={colors.textMuted} />
          </Pressable>
        </GlassInfoCard>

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
        message="You are signed in as Faculty Mentor. Confirm to end this session and return to sign-in."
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
  menuCard: { marginBottom: 20, overflow: 'hidden' },
  menuRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14 },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1, paddingRight: 8 },
  iconBox: { width: 38, height: 38, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  menuTitle: { fontSize: 13.5, fontWeight: '700' },
  menuSub: { fontSize: 11, marginTop: 1 },
  rowDivider: { height: 1, marginHorizontal: 14 },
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
