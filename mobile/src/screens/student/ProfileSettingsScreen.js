import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import { useRoleAccent } from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import {
  GlassInfoCard,
  GlassListCard,
  GlassProgressCard,
} from '../../components/CelestialGlass';
import GlassProgressBar from '../../components/GlassProgressBar';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import ProfileIdentityHeader from '../../components/ProfileIdentityHeader';
import GlassConfirmDialog from '../../components/GlassConfirmDialog';
import { triggerHaptic } from '../../utils/haptics';

export default function ProfileSettingsScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const roleAccent = useRoleAccent('student');
  const {
    studentProfile,
    academicMetrics,
    attendanceData,
    setBarcodeModalVisible,
    showToast,
    logout,
  } = useApp();

  const [pushNotifs, setPushNotifs] = useState(true);
  const [biometrics, setBiometrics] = useState(true);
  const [signOutDialogVisible, setSignOutDialogVisible] = useState(false);

  return (
    <View style={styles.container}>
      <AppHeader title="Profile & Settings" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Reference-aligned Centered Portrait + Pill Handle + 3 Metric Tiles */}
        <ProfileIdentityHeader
          overrideRole="student"
          avatar={studentProfile.avatar}
          name={studentProfile.name}
          pillText={`Roll: ${studentProfile.rollNo} • Verified Scholar`}
          subtitle={`${studentProfile.program} • ${studentProfile.department}`}
          metrics={[
            { value: academicMetrics.cgpa, label: 'CGPA (10.0)', color: roleAccent.color },
            { value: `${attendanceData.overall}%`, label: 'Attendance', color: colors.emerald },
            { value: 0, label: 'Backlogs', color: colors.textPrimary },
          ]}
        />

        {/* Campus Access Token Card */}
        <GlassInfoCard borderRadius={22} padding={18} style={styles.cardGap}>
          <View style={styles.noteHeaderRow}>
            <Ionicons name="qr-code-outline" size={18} color={roleAccent.color} />
            <Text style={[styles.noteTitle, { color: colors.textPrimary }]}>
              Campus Access Token
            </Text>
            <View style={[styles.validPill, { backgroundColor: colors.successBg }]}>
              <Text style={[styles.validPillText, { color: colors.emerald }]}>
                Valid: May 2025
              </Text>
            </View>
          </View>
          <Text style={[styles.noteBody, { color: colors.textSecondary }]}>
            Turnstiles, Central Library, Mess Hall • Student digital credential.
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Display Campus Access Pass"
            style={({ pressed }) => [
              styles.enlargeBarcodeBtn,
              {
                backgroundColor: roleAccent.color,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
            onPress={() => {
              triggerHaptic('selection');
              setBarcodeModalVisible(true);
            }}
          >
            <Ionicons name="scan" size={14} color="#FFFFFF" style={{ marginRight: 6 }} />
            <Text style={styles.enlargeBarcodeBtnText}>Display Pass</Text>
          </Pressable>
        </GlassInfoCard>

        {/* Academic Progress Snapshot */}
        <GlassProgressCard borderRadius={22} padding={18} style={styles.cardGap}>
          <GlassProgressBar
            label="Attendance Eligibility"
            value={attendanceData.overall}
            max={100}
            suffix="%"
            thresholdPct={75}
            color={attendanceData.overall >= 75 ? colors.emerald : colors.danger}
          />
          <View style={{ height: 12 }} />
          <GlassProgressBar
            label="Degree Credit Completion"
            value={academicMetrics.earnedCredits || 118}
            max={academicMetrics.totalCredits || 160}
            suffix={` / ${academicMetrics.totalCredits || 160}`}
            color={roleAccent.color}
          />
        </GlassProgressCard>

        {/* Academic Registry & Advising Staff */}
        <GlassSectionHeader title="Academic Registry & Advisors" />

        <GlassInfoCard borderRadius={22} style={styles.advisorCard}>
          <View style={styles.advisorRow}>
            <Image
              source={studentProfile.mentorPhoto}
              style={[styles.advisorAvatar, { borderColor: roleAccent.border }]}
            />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <View style={[styles.advisorPill, { backgroundColor: roleAccent.soft }]}>
                <Text style={[styles.advisorPillText, { color: roleAccent.color }]}>
                  FACULTY MENTOR
                </Text>
              </View>
              <Text style={[styles.advisorName, { color: colors.textPrimary }]}>
                {studentProfile.mentor}
              </Text>
              <Text style={[styles.advisorRole, { color: colors.textMuted }]}>
                {studentProfile.mentorDept}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Contact Faculty Mentor"
              style={[styles.advisorContactBtn, { backgroundColor: colors.surfaceSubtle }]}
              onPress={() => {
                triggerHaptic('selection');
                showToast('Mentorship desk slot open');
              }}
            >
              <Ionicons name="mail-outline" size={16} color={roleAccent.color} />
            </Pressable>
          </View>

          <View style={[styles.advisorDivider, { backgroundColor: colors.glassBorderSubtle }]} />

          <View style={styles.advisorRow}>
            <Image
              source={require('../../../assets/stitch/faculty_antony.jpg')}
              style={[styles.advisorAvatar, { borderColor: colors.glassBorder }]}
            />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <View style={[styles.advisorPill, { backgroundColor: colors.successBg }]}>
                <Text style={[styles.advisorPillText, { color: colors.emerald }]}>
                  CLASS TUTOR
                </Text>
              </View>
              <Text style={[styles.advisorName, { color: colors.textPrimary }]}>
                Prof. Antony Varghese
              </Text>
              <Text style={[styles.advisorRole, { color: colors.textMuted }]}>
                Dept of Computer Science & Engineering
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Contact Class Tutor"
              style={[styles.advisorContactBtn, { backgroundColor: colors.surfaceSubtle }]}
              onPress={() => {
                triggerHaptic('selection');
                showToast('Connecting to Tutor');
              }}
            >
              <Ionicons name="call-outline" size={16} color={colors.emerald} />
            </Pressable>
          </View>
        </GlassInfoCard>

        {/* Campus Passes & Privileges */}
        <GlassSectionHeader title="Campus Services & Privilege Passes" />

        <View style={styles.passList}>
          <GlassListCard borderRadius={22} padding={16}>
            <View style={styles.passRow}>
              <View style={[styles.passIconWrap, { backgroundColor: roleAccent.soft }]}>
                <Ionicons name="library-outline" size={20} color={roleAccent.color} />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={[styles.passTitle, { color: colors.textPrimary }]}>
                  Central University Library
                </Text>
                <Text style={[styles.passSub, { color: colors.textMuted }]}>
                  Borrow Quota: 4 / 6 active loans • No overdue fines
                </Text>
              </View>
              <View style={[styles.passActiveBadge, { backgroundColor: colors.successBg }]}>
                <Text style={[styles.passActiveBadgeText, { color: colors.emerald }]}>Active</Text>
              </View>
            </View>
          </GlassListCard>

          <GlassListCard borderRadius={22} padding={16}>
            <View style={styles.passRow}>
              <View style={[styles.passIconWrap, { backgroundColor: colors.accentGoldBg }]}>
                <Ionicons name="server-outline" size={20} color={colors.accentGold} />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={[styles.passTitle, { color: colors.textPrimary }]}>
                  HPC Cluster & GPU Lab
                </Text>
                <Text style={[styles.passSub, { color: colors.textMuted }]}>
                  Node 4 (NVIDIA A100) • Allocated for Distributed Systems
                </Text>
              </View>
              <View style={[styles.passActiveBadge, { backgroundColor: colors.successBg }]}>
                <Text style={[styles.passActiveBadgeText, { color: colors.emerald }]}>Granted</Text>
              </View>
            </View>
          </GlassListCard>
        </View>

        {/* Preferences & Security */}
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

          <View style={[styles.settingDivider, { backgroundColor: colors.glassBorderSubtle }]} />

          <View style={styles.settingRow}>
            <View style={styles.settingMeta}>
              <Ionicons name="notifications-outline" size={20} color={roleAccent.color} />
              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text style={[styles.settingTitle, { color: colors.textPrimary }]}>
                  Push Notifications
                </Text>
                <Text style={[styles.settingSub, { color: colors.textMuted }]}>
                  CIA marks, attendance shortage alerts & circulars
                </Text>
              </View>
            </View>
            <Switch
              value={pushNotifs}
              onValueChange={(val) => {
                triggerHaptic('selection');
                setPushNotifs(val);
                showToast(`Push notifications ${val ? 'enabled' : 'disabled'}`);
              }}
              trackColor={{ false: 'rgba(148, 163, 184, 0.35)', true: colors.emerald }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={[styles.settingDivider, { backgroundColor: colors.glassBorderSubtle }]} />

          <View style={styles.settingRow}>
            <View style={styles.settingMeta}>
              <Ionicons name="finger-print-outline" size={20} color={colors.emerald} />
              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text style={[styles.settingTitle, { color: colors.textPrimary }]}>
                  Biometric App Lock
                </Text>
                <Text style={[styles.settingSub, { color: colors.textMuted }]}>
                  Require Fingerprint / Face ID on launch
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

        <GlassListCard borderRadius={22} padding={16} style={styles.roleSwitcherBtn}>
          <View style={styles.passRow}>
            <Ionicons name="shield-checkmark" size={20} color={colors.emerald} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={[styles.roleBtnTitle, { color: colors.textPrimary }]}>
                Active Session: Student Scholar
              </Text>
              <Text style={[styles.roleBtnSub, { color: colors.textMuted }]}>
                Single-login policy enforced • Sign out below to switch accounts
              </Text>
            </View>
          </View>
        </GlassListCard>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Sign Out of Lumos"
          style={({ pressed }) => [
            styles.signOutBtn,
            {
              backgroundColor: colors.dangerBg,
              borderColor: colors.dangerBorder,
              opacity: pressed ? 0.84 : 1,
            },
          ]}
          onPress={() => setSignOutDialogVisible(true)}
        >
          <Ionicons name="log-out-outline" size={18} color={colors.danger} />
          <Text style={[styles.signOutBtnText, { color: colors.danger }]}>
            Sign Out / Lock Workspace
          </Text>
        </Pressable>

        <View style={styles.footerWrap}>
          <Text style={[styles.footerText, { color: colors.textMuted }]}>
            Lumos • Campus360
          </Text>
        </View>
      </ScrollView>

      <GlassConfirmDialog
        visible={signOutDialogVisible}
        onCancel={() => setSignOutDialogVisible(false)}
        onConfirm={() => {
          setSignOutDialogVisible(false);
          logout();
        }}
        title="Sign Out of Lumos?"
        message="You are currently signed in as Student Scholar. Signing out will lock this workspace until you log in again."
        confirmLabel="Sign Out"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 115 },
  cardGap: { marginBottom: 14 },
  noteHeaderRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6, gap: 8 },
  noteTitle: { fontSize: 15, fontWeight: '700', flex: 1 },
  validPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 9999 },
  validPillText: { fontSize: 10.5, fontWeight: '700' },
  noteBody: { fontSize: 12.5, lineHeight: 18, marginBottom: 14 },
  enlargeBarcodeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 9999,
  },
  enlargeBarcodeBtnText: { fontSize: 12, fontWeight: '700', color: '#FFFFFF' },
  advisorCard: { marginBottom: 18 },
  advisorRow: { flexDirection: 'row', alignItems: 'center' },
  advisorAvatar: { width: 44, height: 44, borderRadius: 22, borderWidth: 1.5 },
  advisorPill: { alignSelf: 'flex-start', paddingHorizontal: 7, paddingVertical: 2, borderRadius: 9999, marginBottom: 3 },
  advisorPillText: { fontSize: 9, fontWeight: '800' },
  advisorName: { fontSize: 14, fontWeight: '700' },
  advisorRole: { fontSize: 11, marginTop: 1 },
  advisorContactBtn: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  advisorDivider: { height: 1, marginVertical: 12 },
  passList: { gap: 12, marginBottom: 18 },
  passRow: { flexDirection: 'row', alignItems: 'center' },
  passIconWrap: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  passTitle: { fontSize: 13.5, fontWeight: '700' },
  passSub: { fontSize: 11, marginTop: 2 },
  passActiveBadge: { paddingHorizontal: 9, paddingVertical: 3.5, borderRadius: 9999, marginLeft: 8 },
  passActiveBadgeText: { fontSize: 11, fontWeight: '700' },
  settingsBox: { marginBottom: 14 },
  settingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 4 },
  settingMeta: { flexDirection: 'row', alignItems: 'center', flex: 1, paddingRight: 10 },
  settingTitle: { fontSize: 13.5, fontWeight: '700' },
  settingSub: { fontSize: 11, marginTop: 2 },
  settingDivider: { height: 1, marginVertical: 12 },
  roleSwitcherBtn: { marginBottom: 14 },
  roleBtnTitle: { fontSize: 14, fontWeight: '700' },
  roleBtnSub: { fontSize: 11, marginTop: 2 },
  signOutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 14, borderRadius: 9999, borderWidth: 1, gap: 8, marginBottom: 20 },
  signOutBtnText: { fontSize: 13.5, fontWeight: '700' },
  footerWrap: { alignItems: 'center', marginVertical: 8 },
  footerText: { fontSize: 11, fontWeight: '600' },
  footerSubText: { fontSize: 10, marginTop: 2 },
});
