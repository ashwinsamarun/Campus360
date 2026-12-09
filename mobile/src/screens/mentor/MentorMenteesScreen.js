import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Pressable } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import useRoleAccent from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import GlassCard from '../../components/GlassCard';
import { GlassListCard } from '../../components/CelestialGlass';
import GlassProgressBar from '../../components/GlassProgressBar';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import EmptyStateCard from '../../components/EmptyStateCard';
import { triggerHaptic } from '../../utils/haptics';

export default function MentorMenteesScreen({ navigation }) {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('mentor');
  const { showToast } = useApp();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const menteesList = [
    {
      id: 'm1',
      name: 'Ashwin Varma',
      rollNo: 'RCSS-23-408',
      cgpa: 8.61,
      attendance: 84.2,
      status: 'On Track',
      actionPlan: 'IEEE Paper Abstract Draft review',
      lastReview: '14 Oct 2026',
    },
    {
      id: 'm2',
      name: 'Devika Menon',
      rollNo: 'RCSS-23-412',
      cgpa: 7.42,
      attendance: 72.5,
      status: 'Remedial Intervention',
      actionPlan: 'Cloud Lab attendance recovery clinic',
      lastReview: '22 Oct 2026',
    },
    {
      id: 'm3',
      name: 'Farhan Akhtar',
      rollNo: 'RCSS-23-415',
      cgpa: 8.12,
      attendance: 88.0,
      status: 'On Track',
      actionPlan: 'Industry Internship application guidance',
      lastReview: '05 Oct 2026',
    },
    {
      id: 'm4',
      name: 'Geethu Mohan',
      rollNo: 'RCSS-23-418',
      cgpa: 6.88,
      attendance: 74.0,
      status: 'Remedial Intervention',
      actionPlan: 'DSA remedial tutoring sessions',
      lastReview: '18 Oct 2026',
    },
    {
      id: 'm5',
      name: 'Harikrishnan R',
      rollNo: 'RCSS-23-421',
      cgpa: 9.15,
      attendance: 94.6,
      status: 'On Track',
      actionPlan: 'Honors Degree research thesis prep',
      lastReview: '28 Sep 2026',
    },
    {
      id: 'm6',
      name: 'Irene Joseph',
      rollNo: 'RCSS-23-425',
      cgpa: 8.35,
      attendance: 81.0,
      status: 'On Track',
      actionPlan: 'Minor degree in AI & Data Science',
      lastReview: '10 Oct 2026',
    },
  ];

  const filtered = menteesList.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.rollNo.toLowerCase().includes(search.toLowerCase());
    if (filter === 'at_risk') return matchesSearch && m.attendance < 75;
    if (filter === 'on_track') return matchesSearch && m.attendance >= 75;
    return matchesSearch;
  });

  return (
    <View style={styles.container}>
      <AppHeader title="Assigned Mentees" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <GlassSectionHeader
          title="Cohort Mentorship Roster"
          subtitle={`${filtered.length} of 18 Scholars • Dept. of CSE`}
        />

        <GlassCard borderRadius={18} padding={0} style={styles.searchCard}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color={colors.textMuted} />
            <TextInput
              style={[styles.searchInput, { color: colors.textPrimary }]}
              placeholder="Search by mentee name or roll..."
              placeholderTextColor={colors.textMuted}
              value={search}
              onChangeText={setSearch}
            />
            {search ? (
              <Pressable onPress={() => setSearch('')}>
                <Ionicons name="close-circle" size={18} color={colors.textMuted} />
              </Pressable>
            ) : null}
          </View>
        </GlassCard>

        <View style={styles.chipsRow}>
          {[
            { id: 'all', label: 'All Mentees' },
            { id: 'at_risk', label: 'Support (<75%)' },
            { id: 'on_track', label: 'On Track (≥75%)' },
          ].map((c) => {
            const isSel = filter === c.id;
            return (
              <Pressable
                key={c.id}
                accessibilityRole="button"
                accessibilityState={{ selected: isSel }}
                style={[
                  styles.chip,
                  {
                    backgroundColor: isSel ? roleAccent.color : colors.glassSurface,
                    borderColor: isSel ? roleAccent.color : colors.cardBorder,
                  },
                ]}
                onPress={() => {
                  triggerHaptic('selection');
                  setFilter(c.id);
                }}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: isSel ? '#FFFFFF' : colors.textSecondary },
                  ]}
                >
                  {c.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {filtered.length === 0 ? (
          <EmptyStateCard
            icon="people-outline"
            title="No Matching Mentees"
            message="No assigned mentee matches the active filter or search term."
            actionLabel="Reset Filters"
            onAction={() => {
              setSearch('');
              setFilter('all');
            }}
          />
        ) : (
          <View style={styles.list}>
            {filtered.map((mentee) => {
              const isAtRisk = mentee.attendance < 75;
              return (
                <GlassListCard
                  key={mentee.id}
                  borderRadius={24}
                  padding={18}
                  style={isAtRisk ? { borderColor: colors.dangerBorder } : undefined}
                >
                  <View style={styles.cardTop}>
                    <View
                      style={[
                        styles.avatarPlaceholder,
                        {
                          backgroundColor: isAtRisk ? colors.dangerBg : roleAccent.soft,
                          borderColor: isAtRisk ? colors.dangerBorder : roleAccent.border,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.avatarInitials,
                          { color: isAtRisk ? colors.danger : roleAccent.color },
                        ]}
                      >
                        {mentee.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </Text>
                    </View>
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <Text style={[styles.menteeName, { color: colors.textPrimary }]}>
                        {mentee.name}
                      </Text>
                      <Text style={[styles.menteeRoll, { color: colors.textMuted }]}>
                        Roll: {mentee.rollNo} • S6 CSE Sec A
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: isAtRisk ? colors.dangerBg : colors.successBg },
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusBadgeText,
                          { color: isAtRisk ? colors.danger : colors.emerald },
                        ]}
                      >
                        {mentee.status}
                      </Text>
                    </View>
                  </View>

                  <View style={[styles.statsDivider, { backgroundColor: colors.glassBorderSubtle }]} />

                  <View style={styles.metricsRow}>
                    <View>
                      <Text style={[styles.metricLabel, { color: colors.textMuted }]}>CGPA</Text>
                      <Text style={[styles.metricValue, { color: colors.textPrimary }]}>
                        {mentee.cgpa}
                      </Text>
                    </View>
                    <View>
                      <Text style={[styles.metricLabel, { color: colors.textMuted }]}>Attendance</Text>
                      <Text
                        style={[
                          styles.metricValue,
                          { color: isAtRisk ? colors.danger : colors.emerald },
                        ]}
                      >
                        {mentee.attendance}%
                      </Text>
                    </View>
                    <View>
                      <Text style={[styles.metricLabel, { color: colors.textMuted }]}>Last Review</Text>
                      <Text style={[styles.metricValue, { color: colors.textSecondary }]}>
                        {mentee.lastReview}
                      </Text>
                    </View>
                  </View>

                  <View style={{ marginBottom: 12 }}>
                    <GlassProgressBar
                      value={mentee.attendance}
                      max={100}
                      thresholdPct={75}
                      showValue={false}
                      height={6}
                      color={isAtRisk ? colors.danger : roleAccent.color}
                    />
                  </View>

                  <View
                    style={[
                      styles.actionPlanBox,
                      { backgroundColor: colors.surfaceSecondary, borderColor: colors.glassBorderSubtle },
                    ]}
                  >
                    <Text style={[styles.actionPlanTitle, { color: roleAccent.color }]}>
                      Active Improvement Plan
                    </Text>
                    <Text style={[styles.actionPlanText, { color: colors.textSecondary }]}>
                      {mentee.actionPlan}
                    </Text>
                  </View>

                  <View style={styles.cardActions}>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Log advisory notes for ${mentee.name}`}
                      style={({ pressed }) => [
                        styles.actionBtn,
                        {
                          backgroundColor: colors.surfaceSubtle,
                          borderColor: colors.glassBorderSubtle,
                          opacity: pressed ? 0.8 : 1,
                        },
                      ]}
                      onPress={() => {
                        triggerHaptic('selection');
                        navigation.navigate('Sessions');
                        showToast(`Logged quick advisory notes for ${mentee.name}`);
                      }}
                    >
                      <MaterialIcons name="edit-note" size={16} color={colors.textPrimary} />
                      <Text style={[styles.actionBtnText, { color: colors.textPrimary }]}>
                        Log Notes
                      </Text>
                    </Pressable>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Book review with ${mentee.name}`}
                      style={({ pressed }) => [
                        styles.actionBtnPrimary,
                        {
                          backgroundColor: roleAccent.color,
                          opacity: pressed ? 0.85 : 1,
                        },
                      ]}
                      onPress={() => {
                        triggerHaptic('success');
                        showToast(`Scheduled review invite sent to ${mentee.name}`);
                      }}
                    >
                      <Ionicons name="calendar-outline" size={15} color="#FFFFFF" />
                      <Text style={[styles.actionBtnPrimaryText, { color: '#FFFFFF' }]}>
                        Book Review
                      </Text>
                    </Pressable>
                  </View>
                </GlassListCard>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 115 },
  searchCard: { marginBottom: 12 },
  searchBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, height: 46, gap: 8 },
  searchInput: { flex: 1, fontSize: 13 },
  chipsRow: { flexDirection: 'row', gap: 8, marginBottom: 16, flexWrap: 'wrap' },
  chip: { paddingHorizontal: 13, paddingVertical: 7, borderRadius: 9999, borderWidth: 1 },
  chipText: { fontSize: 11.5, fontWeight: '700' },
  list: { gap: 14 },
  cardTop: { flexDirection: 'row', alignItems: 'center' },
  avatarPlaceholder: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: { fontSize: 15, fontWeight: '800' },
  menteeName: { fontSize: 15, fontWeight: '700' },
  menteeRoll: { fontSize: 11.5, marginTop: 1 },
  statusBadge: { paddingHorizontal: 9, paddingVertical: 3.5, borderRadius: 9999 },
  statusBadgeText: { fontSize: 10, fontWeight: '700' },
  statsDivider: { height: 1, marginVertical: 12 },
  metricsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  metricLabel: { fontSize: 10, fontWeight: '600', textTransform: 'uppercase' },
  metricValue: { fontSize: 14.5, fontWeight: '700', marginTop: 2 },
  actionPlanBox: { padding: 12, borderRadius: 14, borderWidth: 1, marginBottom: 14 },
  actionPlanTitle: { fontSize: 10.5, fontWeight: '700', marginBottom: 2 },
  actionPlanText: { fontSize: 12 },
  cardActions: { flexDirection: 'row', gap: 10 },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 9999,
    borderWidth: 1,
    gap: 5,
  },
  actionBtnText: { fontSize: 12, fontWeight: '700' },
  actionBtnPrimary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 9999,
    gap: 5,
  },
  actionBtnPrimaryText: { fontSize: 12, fontWeight: '700' },
});
