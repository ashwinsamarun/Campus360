import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import useRoleAccent from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import { GlassHeroCard, GlassProgressCard } from '../../components/CelestialGlass';
import GlassProgressBar from '../../components/GlassProgressBar';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import EmptyStateCard from '../../components/EmptyStateCard';
import { triggerHaptic } from '../../utils/haptics';

export default function MentorPlansScreen() {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('mentor');
  const { showToast } = useApp();

  const plans = [
    {
      id: 'p1',
      student: 'Devika Menon',
      roll: 'RCSS-23-412',
      title: 'Lab Attendance & Hands-On Catch-Up',
      target: '75% Required (Currently 72.5%)',
      action: '2 Saturday Compensatory Cloud Labs assigned',
      progress: 60,
      status: 'Active Clinic',
    },
    {
      id: 'p2',
      student: 'Geethu Mohan',
      roll: 'RCSS-23-418',
      title: 'DSA Theory & Algorithm Problem Solving',
      target: 'Target CIA-2 score: 40/50 (CIA-1 was 28)',
      action: 'Peer-tutoring group assigned with Ashwin Varma',
      progress: 40,
      status: 'In Progress',
    },
    {
      id: 'p3',
      student: 'Ashwin Varma',
      roll: 'RCSS-23-408',
      title: 'Research Publication & Honors Degree Track',
      target: 'Submit IEEE Student Conference paper',
      action: 'Abstract approved; draft due 15 Nov',
      progress: 80,
      status: 'On Milestone',
    },
  ];

  return (
    <View style={styles.container}>
      <AppHeader title="Remedial & Honors Plans" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <GlassHeroCard borderRadius={24} style={styles.banner}>
          <View style={styles.bannerRow}>
            <View style={[styles.bannerIcon, { backgroundColor: roleAccent.soft }]}>
              <MaterialIcons name="insights" size={22} color={roleAccent.color} />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={[styles.bannerTitle, { color: colors.textPrimary }]}>
                Mentorship Guidelines
              </Text>
              <Text style={[styles.bannerSub, { color: colors.textSecondary }]}>
                Plans are continuously synchronized with the Class Tutor and Controller of Examinations.
              </Text>
            </View>
          </View>
        </GlassHeroCard>

        <GlassSectionHeader
          title="Active Interventions & Development Plans"
          subtitle={`${plans.length} Active Individual Growth Trajectories`}
        />

        {plans.length === 0 ? (
          <EmptyStateCard
            icon="trending-up-outline"
            title="No Active Plans"
            message="Remedial or honor mentorship growth plans will display here once created."
          />
        ) : (
          <View style={styles.list}>
            {plans.map((p) => (
              <GlassProgressCard key={p.id} borderRadius={24} padding={18}>
                <View style={styles.planHeader}>
                  <View style={{ flex: 1, paddingRight: 8 }}>
                    <Text style={[styles.planStudent, { color: colors.textPrimary }]}>
                      {p.student}
                    </Text>
                    <Text style={[styles.planRoll, { color: colors.textMuted }]}>{p.roll}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: roleAccent.soft }]}>
                    <Text style={[styles.statusBadgeText, { color: roleAccent.color }]}>
                      {p.status}
                    </Text>
                  </View>
                </View>

                <Text style={[styles.planTitle, { color: colors.textPrimary }]}>{p.title}</Text>
                <Text style={[styles.planTarget, { color: colors.textSecondary }]}>
                  Goal: {p.target}
                </Text>

                <View
                  style={[
                    styles.actionRow,
                    { backgroundColor: colors.surfaceSecondary, borderColor: colors.glassBorderSubtle },
                  ]}
                >
                  <Ionicons name="flash-outline" size={16} color={roleAccent.color} />
                  <Text style={[styles.actionText, { color: colors.textPrimary }]}>{p.action}</Text>
                </View>

                <View style={styles.progressContainer}>
                  <GlassProgressBar
                    label="Milestone Completion"
                    value={p.progress}
                    max={100}
                    suffix="%"
                    color={roleAccent.color}
                  />
                </View>

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Update milestones for ${p.student}`}
                  style={({ pressed }) => [
                    styles.updateBtn,
                    {
                      backgroundColor: roleAccent.soft,
                      borderColor: roleAccent.border,
                      opacity: pressed ? 0.8 : 1,
                    },
                  ]}
                  onPress={() => {
                    triggerHaptic('success');
                    showToast(`Progress milestones updated for ${p.student}`);
                  }}
                >
                  <Text style={[styles.updateBtnText, { color: roleAccent.color }]}>
                    Update Milestones
                  </Text>
                </Pressable>
              </GlassProgressCard>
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
  banner: { marginBottom: 20 },
  bannerRow: { flexDirection: 'row', alignItems: 'center' },
  bannerIcon: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  bannerTitle: { fontSize: 14.5, fontWeight: '700', marginBottom: 2 },
  bannerSub: { fontSize: 11.5, lineHeight: 16 },
  list: { gap: 14 },
  planHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  planStudent: { fontSize: 15.5, fontWeight: '700' },
  planRoll: { fontSize: 11.5, marginTop: 2 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 3.5, borderRadius: 9999 },
  statusBadgeText: { fontSize: 10, fontWeight: '700' },
  planTitle: { fontSize: 14, fontWeight: '700', marginBottom: 4 },
  planTarget: { fontSize: 12, marginBottom: 10 },
  actionRow: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 14, borderWidth: 1, gap: 8, marginBottom: 12 },
  actionText: { fontSize: 11.5, fontWeight: '600', flex: 1 },
  progressContainer: { marginBottom: 14 },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  progressLabel: { fontSize: 10.5, fontWeight: '600' },
  progressVal: { fontSize: 11, fontWeight: '700' },
  progressBarTrack: { height: 7, borderRadius: 4, overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 4 },
  updateBtn: { alignItems: 'center', justifyContent: 'center', paddingVertical: 10, borderRadius: 9999, borderWidth: 1 },
  updateBtnText: { fontSize: 12, fontWeight: '700' },
});
