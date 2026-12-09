import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import useRoleAccent from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import { GlassHeroCard, GlassListCard, GlassActionTile } from '../../components/CelestialGlass';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import AnimatedMetricText from '../../components/AnimatedMetricText';
import EmptyStateCard from '../../components/EmptyStateCard';

export default function MentorDashboardScreen({ navigation }) {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('mentor');

  const menteeSummary = {
    total: 18,
    atRisk: 2,
    avgCgpa: '8.42',
  };

  const upcomingSessions = [
    {
      id: 's1',
      student: 'Alex Mercer',
      roll: 'LUM-24-001',
      date: 'Tomorrow, 03:30 PM',
      topic: 'CIA-2 Preparation & Elective Track Allocation',
      status: 'Confirmed',
    },
    {
      id: 's2',
      student: 'Casey Jordan',
      roll: 'LUM-24-003',
      date: 'Friday, 11:30 AM',
      topic: 'Networks Attendance Recovery Plan',
      status: 'Urgent',
    },
  ];

  return (
    <View style={styles.container}>
      <AppHeader title="Mentorship Desk" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <GlassHeroCard borderRadius={24} style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View style={{ flex: 1 }}>
              <View style={[styles.proctorPill, { backgroundColor: roleAccent.soft }]}>
                <Text style={[styles.proctorText, { color: roleAccent.color }]}>
                  FACULTY MENTOR JURISDICTION
                </Text>
              </View>
              <Text style={[styles.mentorName, { color: colors.textPrimary }]}>
                Dr. A. Kuruvilla
              </Text>
              <Text style={[styles.mentorMeta, { color: colors.textSecondary }]}>
                Associate Professor & Research Guide • Cabin LH-302
              </Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.glassBorderSubtle }]} />

          <View style={styles.statsRow}>
            <View style={styles.statCol}>
              <AnimatedMetricText
                value={String(menteeSummary.total)}
                style={[styles.statVal, { color: roleAccent.color }]}
              />
              <Text style={[styles.statLabel, { color: colors.textMuted }]} numberOfLines={1}>
                Assigned Scholars
              </Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.glassBorderSubtle }]} />
            <View style={styles.statCol}>
              <AnimatedMetricText
                value={`0${menteeSummary.atRisk}`}
                style={[styles.statVal, { color: colors.danger }]}
              />
              <Text style={[styles.statLabel, { color: colors.textMuted }]} numberOfLines={1}>
                Need Support
              </Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.glassBorderSubtle }]} />
            <View style={styles.statCol}>
              <AnimatedMetricText
                value={menteeSummary.avgCgpa}
                style={[styles.statVal, { color: colors.emerald }]}
              />
              <Text style={[styles.statLabel, { color: colors.textMuted }]} numberOfLines={1}>
                Mean CGPA
              </Text>
            </View>
          </View>
        </GlassHeroCard>

        <GlassSectionHeader title="Mentorship Management" />

        <View style={styles.gridStack}>
          <View style={styles.gridRow}>
            <GlassActionTile
              borderRadius={22}
              padding={16}
              style={styles.toolCard}
              onPress={() => navigation.navigate('Mentees')}
            >
              <View style={[styles.toolIcon, { backgroundColor: roleAccent.soft }]}>
                <Ionicons name="people" size={20} color={roleAccent.color} />
              </View>
              <Text style={[styles.toolTitle, { color: colors.textPrimary }]} numberOfLines={1}>
                My Mentees
              </Text>
              <Text style={[styles.toolSub, { color: colors.textMuted }]} numberOfLines={1}>
                18 Assigned scholars
              </Text>
            </GlassActionTile>

            <GlassActionTile
              borderRadius={22}
              padding={16}
              style={styles.toolCard}
              onPress={() => navigation.navigate('Sessions')}
            >
              <View style={[styles.toolIcon, { backgroundColor: roleAccent.soft }]}>
                <Ionicons name="calendar-outline" size={20} color={roleAccent.color} />
              </View>
              <Text style={[styles.toolTitle, { color: colors.textPrimary }]} numberOfLines={1}>
                Session Logs
              </Text>
              <Text style={[styles.toolSub, { color: colors.textMuted }]} numberOfLines={1}>
                3 Booked this week
              </Text>
            </GlassActionTile>
          </View>

          <View style={styles.gridRow}>
            <GlassActionTile
              borderRadius={22}
              padding={16}
              style={styles.toolCard}
              onPress={() => navigation.navigate('Plans')}
            >
              <View style={[styles.toolIcon, { backgroundColor: colors.successBg }]}>
                <Ionicons name="trending-up" size={20} color={colors.emerald} />
              </View>
              <Text style={[styles.toolTitle, { color: colors.textPrimary }]} numberOfLines={1}>
                Action Plans
              </Text>
              <Text style={[styles.toolSub, { color: colors.textMuted }]} numberOfLines={1}>
                Remedial Clinics
              </Text>
            </GlassActionTile>

            <GlassActionTile
              borderRadius={22}
              padding={16}
              style={styles.toolCard}
              onPress={() => navigation.navigate('Profile')}
            >
              <View style={[styles.toolIcon, { backgroundColor: roleAccent.soft }]}>
                <Ionicons name="person-circle-outline" size={20} color={roleAccent.color} />
              </View>
              <Text style={[styles.toolTitle, { color: colors.textPrimary }]} numberOfLines={1}>
                Mentor Desk
              </Text>
              <Text style={[styles.toolSub, { color: colors.textMuted }]} numberOfLines={1}>
                Office hours & cabin
              </Text>
            </GlassActionTile>
          </View>
        </View>

        <GlassSectionHeader
          title="Upcoming Mentoring Sessions"
          actionLabel="View All"
          onActionPress={() => navigation.navigate('Sessions')}
          style={{ marginTop: 22 }}
        />

        {upcomingSessions.length === 0 ? (
          <EmptyStateCard
            icon="calendar-outline"
            title="No Sessions Booked"
            message="Scheduled mentee advisory reviews will appear here."
          />
        ) : (
          <View style={styles.sessionsList}>
            {upcomingSessions.map((item) => (
              <GlassListCard
                key={item.id}
                borderRadius={22}
                padding={16}
                style={item.status === 'Urgent' ? { borderColor: colors.dangerBorder } : undefined}
                onPress={() => navigation.navigate('Sessions')}
              >
                <View style={styles.sessionHeader}>
                  <View style={{ flex: 1, marginRight: 8 }}>
                    <Text style={[styles.sessionStudent, { color: colors.textPrimary }]}>
                      {item.student}
                    </Text>
                    <Text style={[styles.sessionRoll, { color: colors.textSecondary }]}>
                      Roll: {item.roll}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor:
                          item.status === 'Urgent' ? colors.dangerBg : colors.successBg,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusBadgeText,
                        { color: item.status === 'Urgent' ? colors.dangerText : colors.emerald },
                      ]}
                    >
                      {item.status}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.sessionTopic, { color: colors.textPrimary }]}>
                  {item.topic}
                </Text>
                <View style={styles.sessionFooter}>
                  <Ionicons name="time-outline" size={13} color={colors.textMuted} />
                  <Text style={[styles.sessionTime, { color: colors.textMuted }]}>{item.date}</Text>
                </View>
              </GlassListCard>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 115 },
  heroCard: { marginBottom: 20 },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  proctorPill: { paddingHorizontal: 10, paddingVertical: 3.5, borderRadius: 9999, alignSelf: 'flex-start', marginBottom: 8 },
  proctorText: { fontSize: 9.5, fontWeight: '800', letterSpacing: 0.5 },
  mentorName: { fontSize: 19, fontWeight: '700', letterSpacing: -0.3 },
  mentorMeta: { fontSize: 12, marginTop: 3 },
  divider: { height: 1, marginVertical: 14 },
  statsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  statCol: { alignItems: 'center', flex: 1, paddingHorizontal: 4 },
  statDivider: { width: 1, height: 28 },
  statVal: { fontSize: 21, fontWeight: '800', letterSpacing: -0.5 },
  statLabel: { fontSize: 10, fontWeight: '600', marginTop: 2, textAlign: 'center' },
  gridStack: { gap: 12 },
  gridRow: { flexDirection: 'row', gap: 12, alignItems: 'stretch' },
  toolCard: { flex: 1 },
  toolIcon: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  toolTitle: { fontSize: 13.5, fontWeight: '700' },
  toolSub: { fontSize: 11, marginTop: 2 },
  sessionsList: { gap: 12 },
  sessionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  sessionStudent: { fontSize: 15, fontWeight: '700' },
  sessionRoll: { fontSize: 11.5, marginTop: 1 },
  statusBadge: { paddingHorizontal: 9, paddingVertical: 3.5, borderRadius: 9999 },
  statusBadgeText: { fontSize: 10.5, fontWeight: '700' },
  sessionTopic: { fontSize: 13, fontWeight: '600', marginBottom: 8 },
  sessionFooter: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  sessionTime: { fontSize: 11.5 },
});
