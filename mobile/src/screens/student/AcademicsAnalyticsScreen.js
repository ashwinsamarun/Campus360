import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  RefreshControl,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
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
import { SkeletonList } from '../../components/SkeletonLoader';

export default function AcademicsAnalyticsScreen() {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('student');
  const { academicMetrics, courses, showToast } = useApp();

  const [selectedSem, setSelectedSem] = useState('Sem VI');
  const [expandedCourse, setExpandedCourse] = useState(courses[0]?.code || 'CS601');
  const { refreshing, onRefresh } = useRefreshState('Academic telemetry & grades refreshed', showToast, 600);

  const semesters = ['Sem VI', 'Sem V', 'Sem IV', 'Consolidated'];

  const courseworkDetails = [
    {
      code: 'CS601',
      name: 'Distributed Systems',
      credits: 4,
      type: 'Core',
      grade: 'A+',
      cia1: 46,
      cia2: 44,
      assignments: 19,
      attendanceScore: 10,
      totalInternal: 94,
      faculty: 'Prof. Antony Varghese',
      remarks: 'Exceptional grasp of consensus algorithms and Raft protocol.',
    },
    {
      code: 'CS602L',
      name: 'Cloud Computing Lab',
      credits: 2,
      type: 'Practical',
      grade: 'O',
      cia1: 49,
      cia2: 48,
      assignments: 20,
      attendanceScore: 10,
      totalInternal: 98,
      faculty: 'Dr. Kuruvilla Joseph',
      remarks: 'Flawless Kubernetes cluster orchestration and telemetry dashboard.',
    },
    {
      code: 'CS603E',
      name: 'Advanced Algorithms',
      credits: 3,
      type: 'Elective',
      grade: 'B+',
      cia1: 34,
      cia2: 36,
      assignments: 16,
      attendanceScore: 7,
      totalInternal: 78,
      faculty: 'Dr. Sunitha Nair',
      remarks: 'Needs improvement in amortized analysis and network flow proofs.',
    },
    {
      code: 'CS604',
      name: 'Compiler Design',
      credits: 4,
      type: 'Core',
      grade: 'A',
      cia1: 42,
      cia2: 43,
      assignments: 18,
      attendanceScore: 9,
      totalInternal: 88,
      faculty: 'Dr. Meenakshi Sundaram',
      remarks: 'Strong lexical analysis implementation; optimize AST traversal.',
    },
    {
      code: 'CS605',
      name: 'Web Technologies & Services',
      credits: 3,
      type: 'Core',
      grade: 'A+',
      cia1: 45,
      cia2: 46,
      assignments: 19,
      attendanceScore: 9,
      totalInternal: 92,
      faculty: 'Prof. Anjali Menon',
      remarks: 'High performance React Native frontend architecture and REST microservices.',
    },
  ];

  const bloomsAptitudes = [
    { skill: 'Problem Solving & Reasoning', score: 88, color: roleAccent.color },
    { skill: 'System Design & Architecture', score: 92, color: colors.emerald },
    { skill: 'Algorithmic Proofs & Complexity', score: 74, color: colors.amber },
    { skill: 'Software Engineering & Code Quality', score: 95, color: colors.accentLavender },
  ];

  const creditsPct = academicMetrics.totalCredits
    ? (academicMetrics.creditsEarned / academicMetrics.totalCredits) * 100
    : 0;

  return (
    <View style={styles.container}>
      <AppHeader title="Academics & Analytics" />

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
        {/* Semester Selection Filter Strip */}
        <GlassCard borderRadius={9999} padding={5} style={styles.semDock}>
          <View style={styles.semSelectorRow}>
            {semesters.map((sem) => {
              const isSelected = selectedSem === sem;
              return (
                <Pressable
                  key={sem}
                  style={[
                    styles.semPill,
                    isSelected && { backgroundColor: roleAccent.color },
                  ]}
                  onPress={() => {
                    triggerHaptic('selection');
                    setSelectedSem(sem);
                  }}
                >
                  <Text
                    style={[
                      styles.semPillText,
                      { color: isSelected ? roleAccent.onAccent : colors.textSecondary },
                    ]}
                    numberOfLines={1}
                  >
                    {sem}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </GlassCard>

        {refreshing ? (
          <SkeletonList count={4} />
        ) : (
          <>
            {/* Dean's List Merit Hero Glass Card */}
            <GlassHeroCard borderRadius={26} style={styles.meritCard}>
              <View style={styles.meritTop}>
                <View style={[styles.meritBadgeWrap, { backgroundColor: roleAccent.bg }]}>
                  <Ionicons name="ribbon" size={24} color={roleAccent.color} />
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <View style={[styles.meritPill, { backgroundColor: roleAccent.bg }]}>
                    <Text style={[styles.meritPillText, { color: roleAccent.color }]}>
                      {"DEAN'S LIST SCHOLAR"}
                    </Text>
                  </View>
                  <Text style={[styles.meritTitle, { color: colors.textPrimary }]}>
                    Cumulative Grade Point Average
                  </Text>
                  <Text style={[styles.meritSubtitle, { color: colors.textSecondary }]}>
                    Department of Computer Science & Engineering
                  </Text>
                </View>
              </View>

              <View style={[styles.meritStatsRow, { borderTopColor: colors.glassBorderSubtle }]}>
                <View style={styles.meritStatCol}>
                  <AnimatedMetricText
                    value={academicMetrics.cgpa}
                    style={[styles.meritStatNum, { color: roleAccent.color }]}
                  />
                  <Text style={[styles.meritStatLabel, { color: colors.textMuted }]}>
                    CGPA (10.0)
                  </Text>
                </View>

                <View style={[styles.meritStatDivider, { backgroundColor: colors.glassBorderSubtle }]} />

                <View style={styles.meritStatCol}>
                  <AnimatedMetricText
                    value={`#${academicMetrics.classRank}`}
                    style={[styles.meritStatNum, { color: colors.textPrimary }]}
                  />
                  <Text style={[styles.meritStatLabel, { color: colors.textMuted }]}>
                    Batch Rank (68)
                  </Text>
                </View>

                <View style={[styles.meritStatDivider, { backgroundColor: colors.glassBorderSubtle }]} />

                <View style={styles.meritStatCol}>
                  <AnimatedMetricText
                    value={`${academicMetrics.creditsEarned}/${academicMetrics.totalCredits}`}
                    style={[styles.meritStatNum, { color: colors.emerald }]}
                  />
                  <Text style={[styles.meritStatLabel, { color: colors.textMuted }]}>
                    Credits
                  </Text>
                </View>
              </View>

              <GlassProgressBar
                label="Degree Completion Progress"
                percentage={creditsPct}
                valueText={`${creditsPct.toFixed(1)}%`}
                color={roleAccent.color}
                style={{ marginTop: 14 }}
              />
            </GlassHeroCard>

            {/* Semester SGPA Progress Bars (Primary Visualization) */}
            <GlassProgressCard borderRadius={24} style={styles.chartCard}>
              <GlassSectionHeader
                title="Semester SGPA Progression"
                subtitle="Consistent upward trend against 8.00 Distinction benchmark"
              />
              <View style={styles.barsStack}>
                {(academicMetrics.sgpaTrajectory || []).map((item) => (
                  <GlassProgressBar
                    key={item.sem}
                    label={item.sem}
                    percentage={Number(item.sgpa) * 10}
                    valueText={`${item.sgpa.toFixed ? item.sgpa.toFixed(2) : item.sgpa} / 10`}
                    color={item.sem.includes('Proj') ? colors.emerald : roleAccent.color}
                    thresholdPct={80}
                    height={8}
                  />
                ))}
              </View>
            </GlassProgressCard>

            {/* Coursework & CIA Breakdown */}
            <GlassSectionHeader
              title="Subject Performance & CIA Matrix"
              subtitle="Tap a subject to inspect CIA-1, CIA-2, and remarks"
            />

            <View style={styles.courseworkList}>
              {courseworkDetails.map((course) => {
                const isExpanded = expandedCourse === course.code;
                const isTopGrade = course.grade === 'O' || course.grade === 'A+';
                return (
                  <GlassCard
                    key={course.code}
                    variant={isExpanded ? 'elevated' : 'progress'}
                    borderRadius={22}
                    padding={0}
                    style={[
                      styles.courseworkCard,
                      isExpanded && { borderColor: roleAccent.color },
                    ]}
                  >
                    <Pressable
                      style={styles.courseworkHeader}
                      onPress={() => {
                        triggerHaptic('selection');
                        setExpandedCourse(isExpanded ? null : course.code);
                      }}
                    >
                      <View style={{ flex: 1 }}>
                        <View style={styles.courseworkMetaRow}>
                          <Text style={[styles.courseworkCode, { color: roleAccent.color }]}>
                            {course.code}
                          </Text>
                          <View
                            style={[styles.courseTypeBadge, { backgroundColor: colors.surfaceSubtle }]}
                          >
                            <Text style={[styles.courseTypeBadgeText, { color: colors.textSecondary }]}>
                              {course.credits} Credits • {course.type}
                            </Text>
                          </View>
                        </View>
                        <Text style={[styles.courseworkName, { color: colors.textPrimary }]}>
                          {course.name}
                        </Text>
                        <Text style={[styles.courseworkFaculty, { color: colors.textMuted }]}>
                          {course.faculty}
                        </Text>
                      </View>

                      <View style={styles.gradeCol}>
                        <View
                          style={[
                            styles.gradePill,
                            { backgroundColor: isTopGrade ? colors.successBg : roleAccent.bg },
                          ]}
                        >
                          <Text
                            style={[
                              styles.gradePillText,
                              { color: isTopGrade ? colors.emerald : roleAccent.color },
                            ]}
                          >
                            Grade {course.grade}
                          </Text>
                        </View>
                        <Ionicons
                          name={isExpanded ? 'chevron-up' : 'chevron-down'}
                          size={18}
                          color={colors.textMuted}
                          style={{ marginTop: 6 }}
                        />
                      </View>
                    </Pressable>

                    <View style={styles.subjectBarWrap}>
                      <GlassProgressBar
                        label="Internal Attainment"
                        percentage={course.totalInternal}
                        valueText={`${course.totalInternal} / 100`}
                        color={
                          course.totalInternal >= 90
                            ? colors.emerald
                            : course.totalInternal >= 80
                            ? roleAccent.color
                            : colors.amber
                        }
                        height={7}
                      />
                    </View>

                    {isExpanded && (
                      <View
                        style={[
                          styles.expandedContainer,
                          {
                            borderTopColor: colors.glassBorderSubtle,
                            backgroundColor: colors.surfaceSecondary,
                          },
                        ]}
                      >
                        <Text style={[styles.breakdownHeader, { color: colors.textMuted }]}>
                          CONTINUOUS ASSESSMENT WEIGHTAGE
                        </Text>

                        <View style={styles.scoreMatrixGrid}>
                          <View style={styles.scoreCell}>
                            <Text style={[styles.scoreCellLabel, { color: colors.textMuted }]}>
                              CIA 1 (50)
                            </Text>
                            <Text style={[styles.scoreCellValue, { color: colors.textPrimary }]}>
                              {course.cia1}
                            </Text>
                          </View>

                          <View style={styles.scoreCell}>
                            <Text style={[styles.scoreCellLabel, { color: colors.textMuted }]}>
                              CIA 2 (50)
                            </Text>
                            <Text style={[styles.scoreCellValue, { color: colors.textPrimary }]}>
                              {course.cia2}
                            </Text>
                          </View>

                          <View style={styles.scoreCell}>
                            <Text style={[styles.scoreCellLabel, { color: colors.textMuted }]}>
                              Tasks (20)
                            </Text>
                            <Text style={[styles.scoreCellValue, { color: colors.textPrimary }]}>
                              {course.assignments}
                            </Text>
                          </View>

                          <View style={styles.scoreCell}>
                            <Text style={[styles.scoreCellLabel, { color: colors.textMuted }]}>
                              Attd (10)
                            </Text>
                            <Text style={[styles.scoreCellValue, { color: colors.emerald }]}>
                              {course.attendanceScore}
                            </Text>
                          </View>
                        </View>

                        <View
                          style={[
                            styles.facultyRemarksBox,
                            {
                              backgroundColor: colors.surfaceSubtle,
                              borderColor: colors.glassBorderSubtle,
                            },
                          ]}
                        >
                          <Ionicons
                            name="chatbox-ellipses-outline"
                            size={16}
                            color={roleAccent.color}
                            style={{ marginTop: 2 }}
                          />
                          <Text style={[styles.facultyRemarksText, { color: colors.textSecondary }]}>
                            {`"${course.remarks}"`}
                          </Text>
                        </View>
                      </View>
                    )}
                  </GlassCard>
                );
              })}
            </View>

            {/* Bloom's Taxonomy & Competency Mastery */}
            <GlassProgressCard borderRadius={24} style={styles.bloomsCard}>
              <View style={styles.bloomsHeader}>
                <View style={[styles.bloomsIconWrap, { backgroundColor: roleAccent.bg }]}>
                  <FontAwesome5 name="brain" size={17} color={roleAccent.color} />
                </View>
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={[styles.bloomsTitle, { color: colors.textPrimary }]}>
                    Cognitive Mastery & Program Outcomes
                  </Text>
                  <Text style={[styles.bloomsSubtitle, { color: colors.textMuted }]}>
                    NBA Tier-1 Outcome Based Education (OBE) Mapping
                  </Text>
                </View>
              </View>

              <View style={styles.skillsList}>
                {bloomsAptitudes.map((item, index) => (
                  <GlassProgressBar
                    key={index}
                    label={item.skill}
                    percentage={item.score}
                    valueText={`${item.score}%`}
                    color={item.color}
                    height={7}
                  />
                ))}
              </View>
            </GlassProgressCard>

            {/* Examination & Transcript Hub */}
            <GlassSectionHeader title="Examination Hub & Records" />

            <View style={styles.examHubActions}>
              <GlassListCard
                borderRadius={20}
                padding={14}
                onPress={() => showToast('ESE Hall Ticket downloaded to storage (PDF)')}
              >
                <View style={styles.examActionRow}>
                  <View style={[styles.actionIconWrap, { backgroundColor: roleAccent.bg }]}>
                    <Ionicons name="download-outline" size={20} color={roleAccent.color} />
                  </View>
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={[styles.actionTitle, { color: colors.textPrimary }]}>
                      ESE Admit Card / Hall Ticket
                    </Text>
                    <Text style={[styles.actionSub, { color: colors.textMuted }]}>
                      Hall B-204 • Desk #34 • Session Dec 2026
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                </View>
              </GlassListCard>

              <GlassListCard
                borderRadius={20}
                padding={14}
                onPress={() => showToast('Official Grade Transcript generated')}
              >
                <View style={styles.examActionRow}>
                  <View style={[styles.actionIconWrap, { backgroundColor: colors.successBg }]}>
                    <MaterialCommunityIcons
                      name="shield-check-outline"
                      size={20}
                      color={colors.emerald}
                    />
                  </View>
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={[styles.actionTitle, { color: colors.textPrimary }]}>
                      Consolidated Grade Ledger (Sem I - V)
                    </Text>
                    <Text style={[styles.actionSub, { color: colors.textMuted }]}>
                      Digitally Signed by Controller of Examinations
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                </View>
              </GlassListCard>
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
  semDock: { marginBottom: 16 },
  semSelectorRow: { flexDirection: 'row', gap: 6 },
  semPill: { flex: 1, paddingHorizontal: 8, paddingVertical: 8, borderRadius: 9999, alignItems: 'center' },
  semPillText: { fontSize: 11.5, fontWeight: '700' },
  meritCard: { marginBottom: 16 },
  meritTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  meritBadgeWrap: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  meritPill: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2.5, borderRadius: 9999, marginBottom: 4 },
  meritPillText: { fontSize: 9.5, fontWeight: '800', letterSpacing: 0.4 },
  meritTitle: { fontSize: 15.5, fontWeight: '700' },
  meritSubtitle: { fontSize: 11.5, marginTop: 1 },
  meritStatsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 14, borderTopWidth: 1 },
  meritStatCol: { flex: 1, alignItems: 'center' },
  meritStatNum: { fontSize: 20, fontWeight: '800' },
  meritStatLabel: { fontSize: 10, fontWeight: '600', marginTop: 2 },
  meritStatDivider: { width: 1, height: 30 },
  chartCard: { marginBottom: 20 },
  barsStack: { gap: 12 },
  courseworkList: { marginBottom: 20, gap: 10 },
  courseworkCard: { overflow: 'hidden' },
  courseworkHeader: { flexDirection: 'row', alignItems: 'center', padding: 15, paddingBottom: 10 },
  courseworkMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 3 },
  courseworkCode: { fontSize: 12, fontWeight: '800' },
  courseTypeBadge: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 9999 },
  courseTypeBadgeText: { fontSize: 9.5, fontWeight: '700' },
  courseworkName: { fontSize: 14.5, fontWeight: '700' },
  courseworkFaculty: { fontSize: 11.5, marginTop: 2 },
  gradeCol: { alignItems: 'flex-end', marginLeft: 10 },
  gradePill: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 9999 },
  gradePillText: { fontSize: 11.5, fontWeight: '800' },
  subjectBarWrap: { paddingHorizontal: 15, paddingBottom: 14 },
  expandedContainer: { borderTopWidth: 1, padding: 15 },
  breakdownHeader: { fontSize: 10, fontWeight: '700', letterSpacing: 0.4, marginBottom: 10 },
  scoreMatrixGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12, gap: 8 },
  scoreCell: { flex: 1, alignItems: 'center' },
  scoreCellLabel: { fontSize: 10, fontWeight: '600' },
  scoreCellValue: { fontSize: 15.5, fontWeight: '800', marginTop: 2 },
  facultyRemarksBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 11, borderRadius: 12, borderWidth: 1 },
  facultyRemarksText: { fontSize: 11.5, fontStyle: 'italic', marginLeft: 8, flex: 1, lineHeight: 16 },
  bloomsCard: { marginBottom: 20 },
  bloomsHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  bloomsIconWrap: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  bloomsTitle: { fontSize: 14.5, fontWeight: '700' },
  bloomsSubtitle: { fontSize: 11, marginTop: 1 },
  skillsList: { gap: 12 },
  examHubActions: { gap: 10 },
  examActionRow: { flexDirection: 'row', alignItems: 'center' },
  actionIconWrap: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  actionTitle: { fontSize: 13.5, fontWeight: '700' },
  actionSub: { fontSize: 11.5, marginTop: 2 },
});
