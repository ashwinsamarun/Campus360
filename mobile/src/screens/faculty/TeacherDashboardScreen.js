import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import { useRoleAccent } from '../../hooks/useRoleAccent';
import { useRefreshState } from '../../hooks/useRefreshState';
import AppHeader from '../../components/AppHeader';
import {
  GlassHeroCard,
  GlassInfoCard,
  GlassListCard,
  GlassAlertCard,
  GlassActionTile,
} from '../../components/CelestialGlass';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import CustomButton from '../../components/CustomButton';
import AnimatedMetricText from '../../components/AnimatedMetricText';
import EmptyStateCard from '../../components/EmptyStateCard';
import { SkeletonList } from '../../components/SkeletonLoader';

export default function TeacherDashboardScreen({ navigation }) {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('faculty_teacher');
  const {
    facultyProfile,
    facultyRoster,
    assignedCourses,
    showToast,
  } = useApp();

  const { refreshing, onRefresh } = useRefreshState('Faculty dashboard refreshed', showToast, 500);

  const atRiskStudents = facultyRoster.filter(
    (s) => s.attendance < 75 || s.currentStatus === 'A'
  );

  return (
    <View style={styles.container}>
      <AppHeader title="Faculty Desk" />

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
          <SkeletonList count={4} style={{ paddingTop: 4 }} />
        ) : (
          <>
            {/* 1. Faculty Profile Hero Card */}
            <GlassHeroCard borderRadius={24} style={styles.facultyHeroCard}>
              <View style={styles.heroTopRow}>
                <Image
                  source={facultyProfile.avatar}
                  style={[styles.heroAvatar, { borderColor: roleAccent.border }]}
                />
                <View style={styles.heroDetails}>
                  <View style={styles.badgeRow}>
                    <View style={[styles.designationPill, { backgroundColor: roleAccent.soft }]}>
                      <Text style={[styles.designationText, { color: roleAccent.color }]}>
                        {facultyProfile.designation}
                      </Text>
                    </View>
                    <View style={[styles.statusPill, { backgroundColor: colors.successBg }]}>
                      <View style={[styles.statusDot, { backgroundColor: colors.emerald }]} />
                      <Text style={[styles.statusText, { color: colors.emerald }]}>On Duty</Text>
                    </View>
                  </View>

                  <Text style={[styles.facultyName, { color: colors.textPrimary }]}>
                    {facultyProfile.name}
                  </Text>
                  <Text style={[styles.facultyDept, { color: colors.textSecondary }]}>
                    {facultyProfile.department} • Cabin #{facultyProfile.cabin}
                  </Text>
                </View>
              </View>

              <View style={[styles.metricsRow, { borderTopColor: colors.glassBorderSubtle }]}>
                <View style={styles.metricCol}>
                  <AnimatedMetricText value="03" style={[styles.metricVal, { color: colors.textPrimary }]} />
                  <Text style={[styles.metricLabel, { color: colors.textMuted }]}>Lectures Today</Text>
                </View>

                <View style={[styles.dividerVertical, { backgroundColor: colors.glassBorderSubtle }]} />

                <View style={styles.metricCol}>
                  <AnimatedMetricText value="87.5%" style={[styles.metricVal, { color: colors.emerald }]} />
                  <Text style={[styles.metricLabel, { color: colors.textMuted }]}>Quorum Mean</Text>
                </View>

                <View style={[styles.dividerVertical, { backgroundColor: colors.glassBorderSubtle }]} />

                <View style={styles.metricCol}>
                  <AnimatedMetricText
                    value={`0${atRiskStudents.length}`}
                    style={[styles.metricVal, { color: atRiskStudents.length > 0 ? colors.danger : colors.emerald }]}
                  />
                  <Text style={[styles.metricLabel, { color: colors.textMuted }]}>Needs Review</Text>
                </View>
              </View>
            </GlassHeroCard>

            {/* 2. Active Session Card */}
            <GlassInfoCard borderRadius={24} style={styles.liveCard}>
              <View style={styles.liveHeaderRow}>
                <View style={[styles.liveIndicatorPill, { backgroundColor: roleAccent.soft }]}>
                  <View style={[styles.statusDot, { backgroundColor: roleAccent.color }]} />
                  <Text style={[styles.liveIndicatorText, { color: roleAccent.color }]}>
                    NEXT LECTURE • 09:30 AM
                  </Text>
                </View>
                <Text style={[styles.roomTag, { color: colors.textSecondary }]}>Lecture Hall 201</Text>
              </View>

              <Text style={[styles.liveCourseTitle, { color: colors.textPrimary }]}>
                CS401 — Database Management Systems
              </Text>
              <Text style={[styles.liveCohortText, { color: colors.textSecondary }]}>
                Class S4 BCA (Sec A) • 44 Registered Scholars
              </Text>

              <CustomButton
                title="Open Live Attendance Terminal"
                variant="primary"
                icon={<Ionicons name="checkbox-outline" size={16} color="#FFFFFF" />}
                onPress={() => navigation.navigate('Students')}
              />
            </GlassInfoCard>

            {/* 3. Assigned Courses Portfolio */}
            <GlassSectionHeader
              title="Assigned Courses"
              actionLabel="View All"
              onActionPress={() => navigation.navigate('Subjects')}
            />

            <View style={styles.sectionList}>
              {assignedCourses.map((course, idx) => (
                <GlassListCard
                  key={idx}
                  borderRadius={22}
                  onPress={() => navigation.navigate('Subjects')}
                >
                  <View style={styles.courseTopRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.courseCode, { color: roleAccent.color }]}>
                        {course.code}
                      </Text>
                      <Text style={[styles.courseName, { color: colors.textPrimary }]}>
                        {course.name}
                      </Text>
                      <Text style={[styles.courseCohort, { color: colors.textSecondary }]}>
                        {course.cohort} • {course.studentsCount} Students
                      </Text>
                    </View>

                    <View style={styles.courseMetricsCol}>
                      <Text
                        style={[
                          styles.attdRate,
                          { color: course.avgAttendance >= 80 ? colors.emerald : colors.danger },
                        ]}
                      >
                        {course.avgAttendance}%
                      </Text>
                      <Text style={[styles.attdLabel, { color: colors.textMuted }]}>Quorum</Text>
                    </View>
                  </View>
                </GlassListCard>
              ))}
            </View>

            {/* 4. At-Risk Scholars */}
            <GlassSectionHeader
              title={`Students Requiring Attention (${atRiskStudents.length})`}
              actionLabel="Monitoring"
              onActionPress={() => navigation.navigate('Monitoring')}
              style={{ marginTop: 18 }}
            />

            {atRiskStudents.length === 0 ? (
              <EmptyStateCard
                icon="checkmark-circle-outline"
                title="All Scholars Compliant"
                message="Every student in your active roster satisfies the 75% quorum threshold."
              />
            ) : (
              <View style={styles.sectionList}>
                {atRiskStudents.slice(0, 2).map((s, idx) => (
                  <GlassAlertCard
                    key={idx}
                    tone="danger"
                    borderRadius={20}
                    padding={14}
                  >
                    <View style={styles.atRiskRow}>
                      <View style={styles.atRiskLeft}>
                        <Ionicons name="warning-outline" size={18} color={colors.danger} />
                        <View style={{ marginLeft: 10 }}>
                          <Text style={[styles.studentName, { color: colors.textPrimary }]}>
                            {s.name}
                          </Text>
                          <Text style={[styles.studentRoll, { color: colors.textSecondary }]}>
                            Roll: {s.rollNo} • {s.currentStatus === 'A' ? 'Absent Today' : 'Low Quorum'}
                          </Text>
                        </View>
                      </View>

                      <View style={[styles.pctBadge, { backgroundColor: colors.dangerBg }]}>
                        <Text style={[styles.pctBadgeText, { color: colors.dangerText }]}>
                          {s.attendance}%
                        </Text>
                      </View>
                    </View>
                  </GlassAlertCard>
                ))}
              </View>
            )}

            {/* 5. Instructional Shortcuts */}
            <GlassSectionHeader title="Instructional Tools" style={{ marginTop: 20 }} />

            <View style={styles.shortcutsRow}>
              <GlassActionTile
                borderRadius={22}
                padding={12}
                style={styles.shortcutCard}
                onPress={() => navigation.navigate('Students')}
              >
                <View style={[styles.shortcutIconBox, { backgroundColor: colors.successBg }]}>
                  <Ionicons name="people-outline" size={18} color={colors.emerald} />
                </View>
                <Text style={[styles.shortcutLabel, { color: colors.textPrimary }]}>Attendance</Text>
                <Text style={[styles.shortcutSub, { color: colors.textMuted }]}>Live Terminal</Text>
              </GlassActionTile>

              <GlassActionTile
                borderRadius={22}
                padding={12}
                style={styles.shortcutCard}
                onPress={() => navigation.navigate('Monitoring')}
              >
                <View style={[styles.shortcutIconBox, { backgroundColor: roleAccent.soft }]}>
                  <Ionicons name="bar-chart-outline" size={18} color={roleAccent.color} />
                </View>
                <Text style={[styles.shortcutLabel, { color: colors.textPrimary }]}>Gradebook</Text>
                <Text style={[styles.shortcutSub, { color: colors.textMuted }]}>CIA Marks</Text>
              </GlassActionTile>

              <GlassActionTile
                borderRadius={22}
                padding={12}
                style={styles.shortcutCard}
                onPress={() => navigation.navigate('Subjects')}
              >
                <View style={[styles.shortcutIconBox, { backgroundColor: roleAccent.soft }]}>
                  <Ionicons name="book-outline" size={18} color={roleAccent.color} />
                </View>
                <Text style={[styles.shortcutLabel, { color: colors.textPrimary }]}>Syllabus</Text>
                <Text style={[styles.shortcutSub, { color: colors.textMuted }]}>Milestones</Text>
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
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 115 },
  facultyHeroCard: { marginBottom: 18 },
  heroTopRow: { flexDirection: 'row', alignItems: 'center' },
  heroAvatar: { width: 58, height: 58, borderRadius: 29, borderWidth: 1.5, overflow: 'hidden' },
  heroDetails: { flex: 1, marginLeft: 14 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  designationPill: { paddingHorizontal: 10, paddingVertical: 3.5, borderRadius: 9999 },
  designationText: { fontSize: 10, fontWeight: '700' },
  statusPill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 3.5, borderRadius: 9999, gap: 5 },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusText: { fontSize: 10, fontWeight: '700' },
  facultyName: { fontSize: 18, fontWeight: '700', letterSpacing: -0.3 },
  facultyDept: { fontSize: 11.5, marginTop: 2 },
  metricsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', marginTop: 14, paddingTop: 14, borderTopWidth: 1 },
  metricCol: { alignItems: 'center' },
  metricVal: { fontSize: 22, fontWeight: '800', letterSpacing: -0.5 },
  metricLabel: { fontSize: 10, fontWeight: '600', marginTop: 2 },
  dividerVertical: { width: 1, height: 24 },
  liveCard: { marginBottom: 20 },
  liveHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  liveIndicatorPill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 3.5, borderRadius: 9999, gap: 5 },
  liveIndicatorText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.4 },
  roomTag: { fontSize: 11, fontWeight: '600' },
  liveCourseTitle: { fontSize: 15.5, fontWeight: '700' },
  liveCohortText: { fontSize: 11.5, marginTop: 2, marginBottom: 14 },
  sectionList: { gap: 10 },
  courseTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  courseCode: { fontSize: 11, fontWeight: '700', letterSpacing: 0.3 },
  courseName: { fontSize: 14.5, fontWeight: '700', marginTop: 2 },
  courseCohort: { fontSize: 11.5, marginTop: 2 },
  courseMetricsCol: { alignItems: 'flex-end' },
  attdRate: { fontSize: 17, fontWeight: '800' },
  attdLabel: { fontSize: 10, fontWeight: '500' },
  atRiskRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  atRiskLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  studentName: { fontSize: 13.5, fontWeight: '700' },
  studentRoll: { fontSize: 11, marginTop: 1 },
  pctBadge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 9999 },
  pctBadgeText: { fontSize: 11, fontWeight: '800' },
  shortcutsRow: { flexDirection: 'row', gap: 10 },
  shortcutCard: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 110 },
  shortcutIconBox: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  shortcutLabel: { fontSize: 11.5, fontWeight: '700', textAlign: 'center' },
  shortcutSub: { fontSize: 10, marginTop: 2, textAlign: 'center' },
});
