import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import { useRoleAccent } from '../../hooks/useRoleAccent';
import { useRefreshState } from '../../hooks/useRefreshState';
import { triggerHaptic } from '../../utils/haptics';
import AppHeader from '../../components/AppHeader';
import {
  GlassHeroCard,
  GlassMetricCard,
  GlassInfoCard,
  GlassActionTile,
  GlassAlertCard,
  GlassProgressCard,
} from '../../components/CelestialGlass';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import GlassProgressBar from '../../components/GlassProgressBar';
import AnimatedMetricText from '../../components/AnimatedMetricText';
import { SkeletonList } from '../../components/SkeletonLoader';

export default function StudentDashboardScreen({ navigation }) {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('student');
  const {
    studentProfile,
    attendanceData,
    academicMetrics,
    courses,
    schedule,
    setBarcodeModalVisible,
    showToast,
  } = useApp();

  const { refreshing, onRefresh } = useRefreshState('Dashboard records refreshed', showToast, 550);

  const criticalCourse = courses.find((c) => c.attendance < 75);
  const nextSession = Array.isArray(schedule) && schedule.length > 0 ? schedule[0] : null;
  const firstName = (studentProfile?.name || 'Alex').split(' ')[0];
  const creditsPct = academicMetrics.totalCredits
    ? (academicMetrics.creditsEarned / academicMetrics.totalCredits) * 100
    : 0;

  return (
    <View style={styles.container}>
      <AppHeader title="Student Portal" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={roleAccent.color}
            colors={[roleAccent.color]}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Personalized Greeting & Semester Header */}
        <View style={styles.greetingBlock}>
          <View style={styles.greetingTopRow}>
            <Text style={[styles.greetingTitle, { color: colors.textPrimary }]}>
              Welcome back, {firstName}
            </Text>
            <View
              style={[
                styles.semesterPill,
                { backgroundColor: roleAccent.bg, borderColor: roleAccent.border },
              ]}
            >
              <Text style={[styles.semesterPillText, { color: roleAccent.color }]}>
                {studentProfile.semester || 'Semester IV'}
              </Text>
            </View>
          </View>
          <Text style={[styles.greetingSub, { color: colors.textSecondary }]}>
            {studentProfile.cohort || 'Class S4 BCA'} • {studentProfile.rollNo}
          </Text>
        </View>

        {refreshing ? (
          <SkeletonList count={4} />
        ) : (
          <>
            {/* 2. Minimal Identity Hero Card + Digital Pass Trigger */}
            <GlassHeroCard borderRadius={26} style={styles.scholarCard}>
              <View style={styles.scholarTopRow}>
                <Image
                  source={studentProfile.avatar}
                  style={[styles.scholarAvatar, { borderColor: roleAccent.border }]}
                />
                <View style={styles.scholarDetails}>
                  <View style={styles.statusPillRow}>
                    <View style={[styles.activePill, { backgroundColor: colors.successBg }]}>
                      <View style={[styles.statusDot, { backgroundColor: colors.emerald }]} />
                      <Text style={[styles.activePillText, { color: colors.emerald }]}>Enrolled</Text>
                    </View>
                    <Text style={[styles.programMeta, { color: colors.textMuted }]} numberOfLines={1}>
                      {studentProfile.program}
                    </Text>
                  </View>
                  <Text style={[styles.scholarName, { color: colors.textPrimary }]}>
                    {studentProfile.name}
                  </Text>
                </View>

                <Pressable
                  onPress={() => {
                    triggerHaptic('selection');
                    setBarcodeModalVisible(true);
                  }}
                  style={({ pressed }) => [
                    styles.qrButton,
                    {
                      backgroundColor: roleAccent.bg,
                      borderColor: roleAccent.border,
                      opacity: pressed ? 0.8 : 1,
                    },
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Show campus digital gate pass"
                >
                  <Ionicons name="qr-code-outline" size={20} color={roleAccent.color} />
                </Pressable>
              </View>
            </GlassHeroCard>

            {/* 3. Essential Academic & Attendance Summary */}
            <View style={styles.metricsRow}>
              <GlassMetricCard
                borderRadius={22}
                style={styles.metricHalf}
                onPress={() => navigation.navigate('Attendance')}
                accessibilityLabel={`Overall attendance ${attendanceData.overall}%`}
              >
                <View style={styles.metricTop}>
                  <Text style={[styles.metricLabel, { color: colors.textMuted }]}>ATTENDANCE</Text>
                  <Ionicons name="pie-chart-outline" size={16} color={colors.emerald} />
                </View>
                <AnimatedMetricText
                  value={`${attendanceData.overall}%`}
                  style={[styles.metricHeroNum, { color: colors.textPrimary }]}
                  adjustsFontSizeToFit
                />
                <GlassProgressBar
                  percentage={attendanceData.overall}
                  valueText={`+${attendanceData.buffer} safe`}
                  height={6}
                  thresholdPct={75}
                />
              </GlassMetricCard>

              <GlassMetricCard
                borderRadius={22}
                style={styles.metricHalf}
                onPress={() => navigation.navigate('Academics')}
                accessibilityLabel={`Projected SGPA ${academicMetrics.projectedSgpa}`}
              >
                <View style={styles.metricTop}>
                  <Text style={[styles.metricLabel, { color: colors.textMuted }]}>PROJECTED SGPA</Text>
                  <Ionicons name="trending-up" size={16} color={roleAccent.color} />
                </View>
                <AnimatedMetricText
                  value={`${academicMetrics.projectedSgpa}`}
                  style={[styles.metricHeroNum, { color: colors.textPrimary }]}
                  adjustsFontSizeToFit
                />
                <GlassProgressBar
                  percentage={Number(academicMetrics.projectedSgpa) * 10}
                  color={roleAccent.color}
                  valueText={`Rank #${academicMetrics.classRank}`}
                  height={6}
                />
              </GlassMetricCard>
            </View>

            {/* Degree Credits Goal Progress */}
            <GlassProgressCard
              borderRadius={22}
              style={styles.creditsCard}
              onPress={() => navigation.navigate('Academics')}
            >
              <GlassProgressBar
                label="Degree Credits Cleared"
                percentage={creditsPct}
                valueText={`${academicMetrics.creditsEarned} / ${academicMetrics.totalCredits}`}
                color={roleAccent.color}
                subtitle={`Cumulative CGPA ${academicMetrics.cgpa} • Dean's List Standing`}
              />
            </GlassProgressCard>

            {/* 4. Next Class Preview */}
            {nextSession && (
              <View style={styles.sectionBlock}>
                <GlassSectionHeader
                  title="Up Next"
                  actionLabel="Weekly Grid"
                  onActionPress={() => navigation.navigate('Timetable')}
                />
                <GlassInfoCard
                  borderRadius={22}
                  onPress={() => navigation.navigate('Timetable')}
                >
                  <View style={styles.nextRow}>
                    <View
                      style={[
                        styles.nextIconBox,
                        {
                          backgroundColor: nextSession.isLive ? colors.successBg : roleAccent.bg,
                          borderColor: nextSession.isLive ? colors.successBorder : roleAccent.border,
                        },
                      ]}
                    >
                      <Ionicons
                        name={nextSession.type === 'Lab' ? 'flask-outline' : 'calendar-outline'}
                        size={20}
                        color={nextSession.isLive ? colors.emerald : roleAccent.color}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <View style={styles.nextMetaRow}>
                        <Text
                          style={[
                            styles.nextTime,
                            { color: nextSession.isLive ? colors.emerald : roleAccent.color },
                          ]}
                        >
                          {nextSession.isLive ? 'IN SESSION • ' : ''}
                          {nextSession.time}
                        </Text>
                      </View>
                      <Text style={[styles.nextTitle, { color: colors.textPrimary }]} numberOfLines={1}>
                        {nextSession.course}
                      </Text>
                      <Text style={[styles.nextSub, { color: colors.textMuted }]} numberOfLines={1}>
                        {nextSession.code} • {nextSession.room} • {nextSession.faculty}
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
                  </View>
                </GlassInfoCard>
              </View>
            )}

            {/* 5. Important Alert (Shown only when attendance < 75%) */}
            {criticalCourse && (
              <GlassAlertCard
                tone="danger"
                borderRadius={22}
                style={styles.alertCard}
                onPress={() => navigation.navigate('Attendance')}
              >
                <View style={styles.alertRow}>
                  <Ionicons name="alert-circle" size={20} color={colors.danger} />
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={[styles.alertTitle, { color: colors.dangerText }]}>
                      {criticalCourse.code} Quorum Alert ({criticalCourse.attendance}%)
                    </Text>
                    <Text style={[styles.alertBody, { color: colors.textSecondary }]}>
                      Attend next {criticalCourse.classesToReach} consecutive classes to cross 75%.
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={colors.danger} />
                </View>
              </GlassAlertCard>
            )}

            {/* 6. Concise Improvement Suggestion */}
            <GlassInfoCard
              borderRadius={22}
              style={styles.suggestionCard}
              onPress={() => navigation.navigate('ImprovementSuggestions')}
            >
              <View style={styles.suggestionRow}>
                <View style={[styles.suggestionIcon, { backgroundColor: roleAccent.bg }]}>
                  <Ionicons name="sparkles-outline" size={18} color={roleAccent.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.suggestionTitle, { color: colors.textPrimary }]}>
                    Performance Suggestion
                  </Text>
                  <Text style={[styles.suggestionText, { color: colors.textSecondary }]} numberOfLines={2}>
                    {criticalCourse
                      ? `Prioritize ${criticalCourse.code} attendance recovery before End-Sem evaluation.`
                      : 'Maintain current CIA momentum to lock Honors distinction tier.'}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
              </View>
            </GlassInfoCard>

            {/* 7. Dedicated Module Shortcuts */}
            <GlassSectionHeader title="Quick Modules" />

            <View style={styles.shortcutsRow}>
              <GlassActionTile
                borderRadius={20}
                padding={13}
                style={styles.shortcutTile}
                onPress={() => navigation.navigate('Attendance')}
              >
                <View style={[styles.shortcutIcon, { backgroundColor: colors.successBg }]}>
                  <Ionicons name="calculator-outline" size={18} color={colors.emerald} />
                </View>
                <Text style={[styles.shortcutLabel, { color: colors.textPrimary }]} numberOfLines={1}>
                  Recovery
                </Text>
              </GlassActionTile>

              <GlassActionTile
                borderRadius={20}
                padding={13}
                style={styles.shortcutTile}
                onPress={() => navigation.navigate('Academics')}
              >
                <View style={[styles.shortcutIcon, { backgroundColor: roleAccent.bg }]}>
                  <Ionicons name="school-outline" size={18} color={roleAccent.color} />
                </View>
                <Text style={[styles.shortcutLabel, { color: colors.textPrimary }]} numberOfLines={1}>
                  Grade Matrix
                </Text>
              </GlassActionTile>

              <GlassActionTile
                borderRadius={20}
                padding={13}
                style={styles.shortcutTile}
                onPress={() => navigation.navigate('StudentMentor')}
              >
                <View style={[styles.shortcutIcon, { backgroundColor: colors.accentGoldBg }]}>
                  <Ionicons name="people-outline" size={18} color={colors.accentGold} />
                </View>
                <Text style={[styles.shortcutLabel, { color: colors.textPrimary }]} numberOfLines={1}>
                  Mentor Desk
                </Text>
              </GlassActionTile>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 118 },
  greetingBlock: { marginBottom: 16 },
  greetingTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  greetingTitle: { fontSize: 24, fontWeight: '700', letterSpacing: -0.5, flex: 1 },
  semesterPill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 9999, borderWidth: 1 },
  semesterPillText: { fontSize: 10.5, fontWeight: '700' },
  greetingSub: { fontSize: 12.5, marginTop: 3 },
  scholarCard: { marginBottom: 16 },
  scholarTopRow: { flexDirection: 'row', alignItems: 'center' },
  scholarAvatar: { width: 52, height: 52, borderRadius: 26, borderWidth: 1.5, overflow: 'hidden' },
  scholarDetails: { flex: 1, marginLeft: 13, marginRight: 8 },
  statusPillRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  activePill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 2.5, borderRadius: 9999, gap: 5 },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  activePillText: { fontSize: 10, fontWeight: '700' },
  programMeta: { fontSize: 11, flex: 1 },
  scholarName: { fontSize: 17, fontWeight: '700', letterSpacing: -0.3 },
  qrButton: { width: 42, height: 42, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  metricsRow: { flexDirection: 'row', gap: 12, marginBottom: 14, alignItems: 'stretch' },
  metricHalf: { flex: 1, justifyContent: 'space-between', minHeight: 132 },
  metricTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  metricLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 0.6 },
  metricHeroNum: { fontSize: 28, fontWeight: '800', letterSpacing: -0.8, marginVertical: 6 },
  creditsCard: { marginBottom: 20 },
  sectionBlock: { marginBottom: 16 },
  nextRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  nextIconBox: { width: 42, height: 42, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  nextMetaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  nextTime: { fontSize: 11, fontWeight: '700' },
  nextTitle: { fontSize: 14.5, fontWeight: '700' },
  nextSub: { fontSize: 11.5, marginTop: 1.5 },
  alertCard: { marginBottom: 14 },
  alertRow: { flexDirection: 'row', alignItems: 'center' },
  alertTitle: { fontSize: 13, fontWeight: '700', marginBottom: 2 },
  alertBody: { fontSize: 12, lineHeight: 17 },
  suggestionCard: { marginBottom: 20 },
  suggestionRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  suggestionIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  suggestionTitle: { fontSize: 13.5, fontWeight: '700', marginBottom: 2 },
  suggestionText: { fontSize: 12, lineHeight: 17 },
  shortcutsRow: { flexDirection: 'row', gap: 10, alignItems: 'stretch' },
  shortcutTile: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  shortcutIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 7 },
  shortcutLabel: { fontSize: 11.5, fontWeight: '700', textAlign: 'center' },
});
