import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import useRoleAccent from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import { GlassProgressCard } from '../../components/CelestialGlass';
import GlassProgressBar from '../../components/GlassProgressBar';
import CustomButton from '../../components/CustomButton';
import EmptyStateCard from '../../components/EmptyStateCard';
import { triggerHaptic } from '../../utils/haptics';

export default function TeacherSubjectsScreen({ navigation }) {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('faculty_teacher');
  const { assignedCourses, setCoeModalVisible } = useApp();

  return (
    <View style={styles.container}>
      <AppHeader title="Assigned Subjects" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {assignedCourses.length === 0 ? (
          <EmptyStateCard
            icon="book-outline"
            title="No Assigned Subjects"
            message="Courses assigned to your faculty portfolio for the active semester will appear here."
          />
        ) : (
          <View style={styles.list}>
            {assignedCourses.map((c) => (
              <GlassProgressCard key={c.code} borderRadius={24} padding={18}>
                <View style={styles.courseHeader}>
                  <View style={{ flex: 1 }}>
                    <View style={styles.codeRow}>
                      <Text style={[styles.code, { color: roleAccent.color }]}>
                        {c.code}
                      </Text>
                      <View style={[styles.cohortPill, { backgroundColor: roleAccent.soft }]}>
                        <Text style={[styles.cohortText, { color: roleAccent.color }]}>
                          {c.cohort}
                        </Text>
                      </View>
                    </View>
                    <Text style={[styles.title, { color: colors.textPrimary }]}>{c.name}</Text>
                  </View>

                  <View style={styles.quorumCol}>
                    <Text
                      style={[
                        styles.quorumVal,
                        { color: c.avgAttendance >= 80 ? colors.emerald : colors.danger },
                      ]}
                    >
                      {c.avgAttendance}%
                    </Text>
                    <Text style={[styles.quorumLabel, { color: colors.textMuted }]}>Quorum</Text>
                  </View>
                </View>

                <View style={{ marginTop: 12 }}>
                  <GlassProgressBar
                    label="Class Attendance Quorum"
                    value={c.avgAttendance}
                    max={100}
                    suffix="%"
                    thresholdPct={75}
                    color={c.avgAttendance >= 75 ? roleAccent.color : colors.danger}
                  />
                </View>

                <View style={[styles.divider, { backgroundColor: colors.glassBorderSubtle }]} />

                <View style={styles.metricsRow}>
                  <View>
                    <Text style={[styles.metricLabel, { color: colors.textMuted }]}>ENROLLED</Text>
                    <Text style={[styles.metricVal, { color: colors.textPrimary }]}>
                      {c.studentsCount} Scholars
                    </Text>
                  </View>
                  <View>
                    <Text style={[styles.metricLabel, { color: colors.textMuted }]}>CIA MEAN</Text>
                    <Text style={[styles.metricVal, { color: colors.textPrimary }]}>
                      {c.avgCia} / 50
                    </Text>
                  </View>
                  <View>
                    <Text style={[styles.metricLabel, { color: colors.textMuted }]}>SHORTAGE</Text>
                    <Text
                      style={[
                        styles.metricVal,
                        { color: c.atRiskCount > 0 ? colors.danger : colors.emerald },
                      ]}
                    >
                      {c.atRiskCount} &lt;75%
                    </Text>
                  </View>
                </View>

                <View style={styles.actionsRow}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Take Attendance for ${c.name}`}
                    style={({ pressed }) => [
                      styles.actionBtn,
                      {
                        backgroundColor: roleAccent.soft,
                        borderColor: roleAccent.border,
                        opacity: pressed ? 0.8 : 1,
                      },
                    ]}
                    onPress={() => {
                      triggerHaptic('selection');
                      navigation.navigate('LiveAttendanceTerminal');
                    }}
                  >
                    <Ionicons name="finger-print" size={15} color={roleAccent.color} />
                    <Text style={[styles.actionBtnText, { color: roleAccent.color }]}>
                      Take Attendance
                    </Text>
                  </Pressable>

                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`View Gradebook and CIA for ${c.name}`}
                    style={({ pressed }) => [
                      styles.actionBtn,
                      {
                        backgroundColor: colors.surfaceSecondary,
                        borderColor: colors.glassBorderSubtle,
                        opacity: pressed ? 0.8 : 1,
                      },
                    ]}
                    onPress={() => {
                      triggerHaptic('selection');
                      navigation.navigate('Monitoring');
                    }}
                  >
                    <Ionicons name="bar-chart-outline" size={15} color={roleAccent.color} />
                    <Text style={[styles.actionBtnText, { color: colors.textPrimary }]}>
                      Gradebook & CIA
                    </Text>
                  </Pressable>
                </View>
              </GlassProgressCard>
            ))}
          </View>
        )}

        <CustomButton
          title="Export Course Portfolio"
          variant="primary"
          icon={<Ionicons name="document-text-outline" size={17} color="#FFFFFF" />}
          onPress={() => setCoeModalVisible(true)}
          style={{ marginTop: 18 }}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 115 },
  list: { gap: 14 },
  courseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  codeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  code: { fontSize: 12.5, fontWeight: '800' },
  cohortPill: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: 9999 },
  cohortText: { fontSize: 9.5, fontWeight: '800' },
  title: { fontSize: 16, fontWeight: '700' },
  quorumCol: { alignItems: 'flex-end', marginLeft: 10 },
  quorumVal: { fontSize: 20, fontWeight: '800' },
  quorumLabel: { fontSize: 10, fontWeight: '600' },
  divider: { height: 1, marginVertical: 14 },
  metricsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  metricLabel: { fontSize: 9.5, fontWeight: '700', letterSpacing: 0.4 },
  metricVal: { fontSize: 13.5, fontWeight: '700', marginTop: 2 },
  actionsRow: { flexDirection: 'row', gap: 10 },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
    borderRadius: 9999,
    borderWidth: 1,
    gap: 6,
  },
  actionBtnText: { fontSize: 12, fontWeight: '700' },
});
