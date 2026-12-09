import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  RefreshControl,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import { useRoleAccent } from '../../hooks/useRoleAccent';
import { useRefreshState } from '../../hooks/useRefreshState';
import { triggerHaptic } from '../../utils/haptics';
import AppHeader from '../../components/AppHeader';
import {
  GlassHeroCard,
  GlassListCard,
  GlassProgressCard,
} from '../../components/CelestialGlass';
import GlassCard from '../../components/GlassCard';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import GlassProgressBar from '../../components/GlassProgressBar';
import AnimatedMetricText from '../../components/AnimatedMetricText';
import AttendanceCalendarCard from '../../components/AttendanceCalendarCard';
import EmptyStateCard from '../../components/EmptyStateCard';
import { SkeletonList } from '../../components/SkeletonLoader';
import { calculateAttendanceRecovery } from '../../services/academicService';

export default function AttendanceCalculatorScreen() {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('student');
  const {
    attendanceData,
    courses,
    dutyLeaves,
    addDutyLeave,
    showToast,
  } = useApp();

  const { refreshing, onRefresh } = useRefreshState('Attendance data synchronized', showToast, 600);
  const [selectedCourseCode, setSelectedCourseCode] = useState(courses[2]?.code || 'CS403');
  const [totalClasses, setTotalClasses] = useState(courses[2]?.total || 40);
  const [attendedClasses, setAttendedClasses] = useState(courses[2]?.attended || 29);
  const [targetPercentage, setTargetPercentage] = useState(75);

  const handleSelectCourse = (course) => {
    triggerHaptic('selection');
    setSelectedCourseCode(course.code);
    setTotalClasses(course.total);
    setAttendedClasses(course.attended);
  };

  const calcResult = calculateAttendanceRecovery(
    totalClasses,
    attendedClasses,
    targetPercentage / 100
  );

  return (
    <View style={styles.container}>
      <AppHeader title="Attendance & Planner" />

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
        {refreshing ? (
          <SkeletonList count={4} />
        ) : (
          <>
            {/* Master Aggregate Attendance Hero */}
            <GlassHeroCard borderRadius={26} style={styles.masterCard}>
              <View style={styles.masterTopRow}>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <Text style={[styles.masterCardTitle, { color: colors.textPrimary }]}>
                    Cumulative Aggregate Quorum
                  </Text>
                  <Text style={[styles.masterCardSubtitle, { color: colors.textMuted }]}>
                    Odd Semester 2026 • {courses.length} Enrolled Courses
                  </Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: colors.successBg }]}>
                  <Ionicons name="checkmark-circle" size={14} color={colors.emerald} />
                  <Text style={[styles.statusBadgeText, { color: colors.emerald }]}>
                    Safe Standing
                  </Text>
                </View>
              </View>

              <View style={styles.heroNumbersRow}>
                <AnimatedMetricText
                  value={`${attendanceData.overall}%`}
                  style={[styles.heroBigPct, { color: colors.emerald }]}
                />
                <View style={styles.heroStatsCol}>
                  <Text style={[styles.heroStatLine, { color: colors.textPrimary }]}>
                    {attendanceData.attendedPeriods} / {attendanceData.totalPeriods} Attended
                  </Text>
                  <Text style={[styles.heroBufferLine, { color: colors.emerald }]}>
                    +{attendanceData.buffer} Classes Safety Cushion
                  </Text>
                </View>
              </View>

              <GlassProgressBar
                percentage={attendanceData.overall}
                valueText="Target 75.0%"
                color={colors.emerald}
                height={10}
                thresholdPct={75}
                style={{ marginBottom: 14 }}
              />

              <View
                style={[
                  styles.regulationNote,
                  {
                    backgroundColor: colors.surfaceSecondary,
                    borderColor: colors.glassBorderSubtle,
                  },
                ]}
              >
                <Ionicons name="information-circle-outline" size={16} color={roleAccent.color} />
                <Text style={[styles.regulationNoteText, { color: colors.textSecondary }]}>
                  Eligible for End-Sem Examinations (ESE) without condonation or penalty.
                </Text>
              </View>
            </GlassHeroCard>

            {/* Interactive Attendance Calendar */}
            <AttendanceCalendarCard courses={courses} dutyLeaves={dutyLeaves} />

            {/* Course-Wise Attendance Progress Bars */}
            <GlassSectionHeader
              title="Course Breakdown & Standing"
              subtitle="Tap a course to simulate recovery in calculator below"
            />

            {courses.length === 0 ? (
              <EmptyStateCard
                icon="book-outline"
                title="No Attendance Records"
                description="No enrolled course attendance logs are currently available."
              />
            ) : (
              <View style={styles.courseList}>
                {courses.map((course) => {
                  const isSelected = course.code === selectedCourseCode;
                  const isCritical = course.attendance < 75;
                  const isWarning = course.attendance >= 75 && course.attendance < 80;

                  const badgeBg = isCritical
                    ? colors.dangerBg
                    : isWarning
                    ? colors.warningBg
                    : colors.successBg;

                  const badgeColor = isCritical
                    ? colors.danger
                    : isWarning
                    ? colors.amber
                    : colors.emerald;

                  const badgeLabel = isCritical
                    ? `Critical (-${course.classesToReach})`
                    : isWarning
                    ? `Caution (+${course.classesToReach})`
                    : `Safe (+${course.classesToReach})`;

                  return (
                    <GlassProgressCard
                      key={course.code}
                      borderRadius={22}
                      padding={16}
                      style={[
                        isSelected && { borderColor: roleAccent.color, borderWidth: 1.5 },
                        !isSelected && isCritical && { borderColor: colors.dangerBorder },
                      ]}
                      onPress={() => handleSelectCourse(course)}
                    >
                      <View style={styles.courseCardTop}>
                        <View style={{ flex: 1, marginRight: 8 }}>
                          <View style={styles.courseCodeRow}>
                            <Text style={[styles.courseCode, { color: roleAccent.color }]}>
                              {course.code}
                            </Text>
                            <View style={[styles.courseStatusPill, { backgroundColor: badgeBg }]}>
                              <Text style={[styles.courseStatusPillText, { color: badgeColor }]}>
                                {badgeLabel}
                              </Text>
                            </View>
                          </View>
                          <Text style={[styles.courseName, { color: colors.textPrimary }]}>
                            {course.name}
                          </Text>
                          <Text style={[styles.courseFaculty, { color: colors.textMuted }]}>
                            {course.faculty}
                          </Text>
                        </View>

                        <View style={styles.coursePercentageCol}>
                          <Text style={[styles.coursePercentage, { color: badgeColor }]}>
                            {course.attendance}%
                          </Text>
                          <Text style={[styles.courseCount, { color: colors.textMuted }]}>
                            {course.attended}/{course.total} classes
                          </Text>
                        </View>
                      </View>

                      <GlassProgressBar
                        percentage={course.attendance}
                        color={badgeColor}
                        height={7}
                        thresholdPct={75}
                      />
                    </GlassProgressCard>
                  );
                })}
              </View>
            )}

            {/* Interactive Attendance Recovery Planner */}
            <GlassCard variant="metric" borderRadius={24} style={styles.calculatorCard}>
              <View style={styles.calculatorHeader}>
                <View style={[styles.calcIconWrap, { backgroundColor: roleAccent.bg }]}>
                  <Ionicons name="calculator" size={20} color={roleAccent.color} />
                </View>
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={[styles.calculatorTitle, { color: colors.textPrimary }]}>
                    Attendance Recovery Simulator
                  </Text>
                  <Text style={[styles.calculatorSubtitle, { color: colors.textMuted }]}>
                    Formula: x = ⌈(R × T - P) / (1 - R)⌉
                  </Text>
                </View>
                <View style={[styles.activeCoursePill, { backgroundColor: roleAccent.bg }]}>
                  <Text style={[styles.activeCoursePillText, { color: roleAccent.color }]}>
                    {selectedCourseCode}
                  </Text>
                </View>
              </View>

              <View style={styles.steppersRow}>
                <View
                  style={[
                    styles.stepperBox,
                    {
                      backgroundColor: colors.surfaceSecondary,
                      borderColor: colors.glassBorderSubtle,
                    },
                  ]}
                >
                  <Text style={[styles.stepperLabel, { color: colors.textMuted }]}>
                    Conducted (T)
                  </Text>
                  <View style={styles.stepperControls}>
                    <Pressable
                      style={[
                        styles.stepBtn,
                        { backgroundColor: colors.surfaceSubtle, borderColor: colors.glassBorderSubtle },
                      ]}
                      onPress={() => {
                        triggerHaptic('selection');
                        setTotalClasses(Math.max(attendedClasses, totalClasses - 1));
                      }}
                      accessibilityRole="button"
                      accessibilityLabel="Decrease conducted classes"
                    >
                      <Ionicons name="remove" size={16} color={colors.textPrimary} />
                    </Pressable>
                    <AnimatedMetricText
                      value={totalClasses}
                      style={[styles.stepperVal, { color: colors.textPrimary }]}
                    />
                    <Pressable
                      style={[
                        styles.stepBtn,
                        { backgroundColor: colors.surfaceSubtle, borderColor: colors.glassBorderSubtle },
                      ]}
                      onPress={() => {
                        triggerHaptic('selection');
                        setTotalClasses(totalClasses + 1);
                      }}
                      accessibilityRole="button"
                      accessibilityLabel="Increase conducted classes"
                    >
                      <Ionicons name="add" size={16} color={colors.textPrimary} />
                    </Pressable>
                  </View>
                </View>

                <View
                  style={[
                    styles.stepperBox,
                    {
                      backgroundColor: colors.surfaceSecondary,
                      borderColor: colors.glassBorderSubtle,
                    },
                  ]}
                >
                  <Text style={[styles.stepperLabel, { color: colors.textMuted }]}>
                    Attended (P)
                  </Text>
                  <View style={styles.stepperControls}>
                    <Pressable
                      style={[
                        styles.stepBtn,
                        { backgroundColor: colors.surfaceSubtle, borderColor: colors.glassBorderSubtle },
                      ]}
                      onPress={() => {
                        triggerHaptic('selection');
                        setAttendedClasses(Math.max(0, attendedClasses - 1));
                      }}
                      accessibilityRole="button"
                      accessibilityLabel="Decrease attended classes"
                    >
                      <Ionicons name="remove" size={16} color={colors.textPrimary} />
                    </Pressable>
                    <AnimatedMetricText
                      value={attendedClasses}
                      style={[styles.stepperVal, { color: colors.textPrimary }]}
                    />
                    <Pressable
                      style={[
                        styles.stepBtn,
                        { backgroundColor: colors.surfaceSubtle, borderColor: colors.glassBorderSubtle },
                      ]}
                      onPress={() => {
                        triggerHaptic('selection');
                        setAttendedClasses(Math.min(totalClasses, attendedClasses + 1));
                      }}
                      accessibilityRole="button"
                      accessibilityLabel="Increase attended classes"
                    >
                      <Ionicons name="add" size={16} color={colors.textPrimary} />
                    </Pressable>
                  </View>
                </View>
              </View>

              <Text style={[styles.targetSelectorLabel, { color: colors.textMuted }]}>
                TARGET THRESHOLD (R)
              </Text>
              <View style={styles.thresholdButtonsRow}>
                {[75, 80, 85, 90].map((rate) => {
                  const isSelected = targetPercentage === rate;
                  return (
                    <Pressable
                      key={rate}
                      style={[
                        styles.targetRateBtn,
                        {
                          backgroundColor: isSelected ? roleAccent.color : colors.surfaceSecondary,
                          borderColor: isSelected ? roleAccent.color : colors.glassBorderSubtle,
                        },
                      ]}
                      onPress={() => {
                        triggerHaptic('selection');
                        setTargetPercentage(rate);
                      }}
                    >
                      <Text
                        style={[
                          styles.targetRateText,
                          { color: isSelected ? roleAccent.onAccent : colors.textPrimary },
                        ]}
                      >
                        {rate}%
                      </Text>
                      <Text
                        style={[
                          styles.targetRateSub,
                          {
                            color: isSelected ? roleAccent.onAccent : colors.textMuted,
                            opacity: isSelected ? 0.85 : 1,
                          },
                        ]}
                      >
                        {rate === 75
                          ? 'Min Pass'
                          : rate === 80
                          ? 'Safe Margin'
                          : rate === 85
                          ? 'Distinction'
                          : 'Honors'}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <View
                style={[
                  styles.calcResultBanner,
                  {
                    backgroundColor:
                      calcResult.status === 'deficit' ? colors.dangerBg : colors.successBg,
                    borderColor:
                      calcResult.status === 'deficit' ? colors.dangerBorder : colors.successBorder,
                  },
                ]}
              >
                <View style={styles.resultBannerTop}>
                  <Ionicons
                    name={calcResult.status === 'deficit' ? 'alert-circle' : 'shield-checkmark'}
                    size={22}
                    color={calcResult.status === 'deficit' ? colors.danger : colors.emerald}
                  />
                  <Text
                    style={[
                      styles.resultHeadline,
                      { color: calcResult.status === 'deficit' ? colors.danger : colors.emerald },
                    ]}
                  >
                    {calcResult.status === 'deficit'
                      ? `Attend Next ${calcResult.classesNeeded} Consecutive Classes`
                      : `Safe! Can Miss Up To ${calcResult.safeBunks} Classes`}
                  </Text>
                </View>

                <Text style={[styles.resultExplanation, { color: colors.textSecondary }]}>
                  {calcResult.explanation}
                </Text>

                <View style={[styles.recoveryStatRow, { borderTopColor: colors.glassBorderSubtle }]}>
                  <View>
                    <Text style={[styles.recoveryStatLabel, { color: colors.textMuted }]}>
                      Current
                    </Text>
                    <AnimatedMetricText
                      value={`${calcResult.currentPercentage}%`}
                      style={[styles.recoveryStatVal, { color: colors.textPrimary }]}
                    />
                  </View>

                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color={colors.textMuted}
                    style={{ marginHorizontal: 10 }}
                  />

                  <View>
                    <Text style={[styles.recoveryStatLabel, { color: colors.textMuted }]}>
                      Projected
                    </Text>
                    <AnimatedMetricText
                      value={`${calcResult.projectedPercentage}%`}
                      style={[
                        styles.recoveryStatVal,
                        { color: calcResult.status === 'deficit' ? roleAccent.color : colors.emerald },
                      ]}
                    />
                  </View>

                  <View style={{ flex: 1, alignItems: 'flex-end' }}>
                    <Text style={[styles.recoveryStatLabel, { color: colors.textMuted }]}>
                      New Quorum
                    </Text>
                    <AnimatedMetricText
                      value={`${calcResult.projectedAttended} / ${calcResult.projectedTotal}`}
                      style={[styles.recoveryStatVal, { color: colors.textPrimary }]}
                    />
                  </View>
                </View>
              </View>
            </GlassCard>

            {/* Duty Leave (DL) & Medical Exemption Ledger */}
            <GlassSectionHeader
              title="Duty Leave (DL) & Exemptions"
              subtitle="University sanctioned attendance compensations"
            />

            <View style={styles.dlList}>
              {dutyLeaves.map((dl) => (
                <GlassListCard key={dl.id} borderRadius={20} padding={15}>
                  <View style={styles.dlHeader}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.dlEvent, { color: colors.textPrimary }]}>
                        {dl.event}
                      </Text>
                      <Text style={[styles.dlDate, { color: colors.textMuted }]}>{dl.date}</Text>
                    </View>
                    <View
                      style={[
                        styles.dlStatusPill,
                        {
                          backgroundColor:
                            dl.status === 'Approved' ? colors.successBg : colors.warningBg,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.dlStatusPillText,
                          { color: dl.status === 'Approved' ? colors.emerald : colors.amber },
                        ]}
                      >
                        {dl.status}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.dlBottomRow}>
                    <View style={styles.dlClassesCredited}>
                      <Ionicons name="add-circle" size={14} color={colors.emerald} />
                      <Text style={[styles.dlClassesText, { color: colors.emerald }]}>
                        +{dl.classes} classes credited
                      </Text>
                    </View>
                    <Text style={[styles.dlApprover, { color: colors.textMuted }]}>
                      Sign: {dl.approvedBy}
                    </Text>
                  </View>
                </GlassListCard>
              ))}

              <Pressable
                style={({ pressed }) => [
                  styles.fileDlBtn,
                  {
                    backgroundColor: roleAccent.bg,
                    borderColor: roleAccent.border,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
                onPress={() => {
                  triggerHaptic('success');
                  addDutyLeave({
                    event: 'IEEE Student Conference 2026',
                    date: '25 Nov 2026',
                    classes: 2,
                    status: 'Pending Tutor Verification',
                    approvedBy: 'Class Tutor',
                  });
                  showToast('Duty Leave request submitted for tutor verification');
                }}
                accessibilityRole="button"
              >
                <MaterialCommunityIcons
                  name="file-document-edit-outline"
                  size={18}
                  color={roleAccent.color}
                />
                <Text style={[styles.fileDlBtnText, { color: roleAccent.color }]}>
                  File New Duty Leave / Medical Exemption
                </Text>
              </Pressable>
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
  masterCard: { marginBottom: 20 },
  masterTopRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 },
  masterCardTitle: { fontSize: 16, fontWeight: '700' },
  masterCardSubtitle: { fontSize: 11.5, marginTop: 2 },
  statusBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 9, paddingVertical: 4, borderRadius: 9999 },
  statusBadgeText: { fontSize: 11, fontWeight: '700', marginLeft: 4 },
  heroNumbersRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14, gap: 14 },
  heroBigPct: { fontSize: 34, fontWeight: '800', letterSpacing: -1 },
  heroStatsCol: { flex: 1 },
  heroStatLine: { fontSize: 14, fontWeight: '700' },
  heroBufferLine: { fontSize: 12, fontWeight: '600', marginTop: 2 },
  regulationNote: { flexDirection: 'row', alignItems: 'center', padding: 11, borderRadius: 14, borderWidth: 1 },
  regulationNoteText: { fontSize: 11.5, marginLeft: 8, flex: 1 },
  courseList: { marginBottom: 20, gap: 12 },
  courseCardTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 },
  courseCodeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 3 },
  courseCode: { fontSize: 12, fontWeight: '800' },
  courseStatusPill: { paddingHorizontal: 8, paddingVertical: 2.5, borderRadius: 9999 },
  courseStatusPillText: { fontSize: 10, fontWeight: '700' },
  courseName: { fontSize: 14.5, fontWeight: '700' },
  courseFaculty: { fontSize: 11.5, marginTop: 2 },
  coursePercentageCol: { alignItems: 'flex-end' },
  coursePercentage: { fontSize: 20, fontWeight: '800' },
  courseCount: { fontSize: 11, fontWeight: '600', marginTop: 1 },
  calculatorCard: { marginBottom: 20 },
  calculatorHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  calcIconWrap: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  calculatorTitle: { fontSize: 14.5, fontWeight: '700' },
  calculatorSubtitle: { fontSize: 11, marginTop: 1 },
  activeCoursePill: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 9999 },
  activeCoursePillText: { fontSize: 11, fontWeight: '800' },
  steppersRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  stepperBox: { flex: 1, borderRadius: 16, borderWidth: 1, padding: 11, alignItems: 'center' },
  stepperLabel: { fontSize: 11, fontWeight: '700', marginBottom: 6 },
  stepperControls: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  stepBtn: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  stepperVal: { fontSize: 18, fontWeight: '800', minWidth: 26, textAlign: 'center' },
  targetSelectorLabel: { fontSize: 10.5, fontWeight: '700', letterSpacing: 0.5, marginBottom: 8 },
  thresholdButtonsRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  targetRateBtn: { flex: 1, borderRadius: 12, borderWidth: 1, paddingVertical: 8, alignItems: 'center' },
  targetRateText: { fontSize: 13, fontWeight: '800' },
  targetRateSub: { fontSize: 8.5, fontWeight: '600', marginTop: 2 },
  calcResultBanner: { borderRadius: 16, borderWidth: 1, padding: 14 },
  resultBannerTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  resultHeadline: { fontSize: 13.5, fontWeight: '800', marginLeft: 8, flex: 1 },
  resultExplanation: { fontSize: 12, lineHeight: 17, marginBottom: 12 },
  recoveryStatRow: { flexDirection: 'row', alignItems: 'center', paddingTop: 10, borderTopWidth: 1 },
  recoveryStatLabel: { fontSize: 10, fontWeight: '600' },
  recoveryStatVal: { fontSize: 13.5, fontWeight: '800', marginTop: 1 },
  dlList: { gap: 10 },
  dlHeader: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 },
  dlEvent: { fontSize: 13.5, fontWeight: '700' },
  dlDate: { fontSize: 11, marginTop: 2 },
  dlStatusPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 9999 },
  dlStatusPillText: { fontSize: 10.5, fontWeight: '700' },
  dlBottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dlClassesCredited: { flexDirection: 'row', alignItems: 'center' },
  dlClassesText: { fontSize: 11.5, fontWeight: '700', marginLeft: 4 },
  dlApprover: { fontSize: 11 },
  fileDlBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: 9999, borderWidth: 1, paddingVertical: 14, marginTop: 4 },
  fileDlBtnText: { fontSize: 13, fontWeight: '700', marginLeft: 8 },
});
