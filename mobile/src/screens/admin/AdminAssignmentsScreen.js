import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import useRoleAccent from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import GlassCard from '../../components/GlassCard';
import { GlassListCard } from '../../components/CelestialGlass';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import { triggerHaptic } from '../../utils/haptics';

export default function AdminAssignmentsScreen() {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('admin');
  const { showToast } = useApp();

  const [activeTab, setActiveTab] = useState('courses');

  const courseAllocations = [
    {
      id: 'c-1',
      code: 'CS601',
      title: 'Distributed Systems',
      faculty: 'Prof. Antony Varghese',
      dept: 'Dept of CSE',
      cohort: 'B.Tech CSE S6-A',
      credits: 4,
      sessions: 40,
    },
    {
      id: 'c-2',
      code: 'CS602L',
      title: 'Cloud Computing Lab',
      faculty: 'Prof. Antony Varghese',
      dept: 'Dept of CSE',
      cohort: 'B.Tech CSE S6-A',
      credits: 2,
      sessions: 30,
    },
    {
      id: 'c-3',
      code: 'CS603E',
      title: 'Advanced Algorithms',
      faculty: 'Dr. Sunitha Nair',
      dept: 'Dept of CSE',
      cohort: 'B.Tech CSE S6-B',
      credits: 3,
      sessions: 36,
    },
    {
      id: 'c-4',
      code: 'CS604',
      title: 'Compiler Construction',
      faculty: 'Dr. Rajesh P.K',
      dept: 'Dept of CSE',
      cohort: 'B.Tech CSE S6-A & B',
      credits: 4,
      sessions: 42,
    },
  ];

  const mentorAllocations = [
    {
      id: 'm-1',
      mentor: 'Dr. Abraham Kuruvilla',
      title: 'Assoc. Professor',
      cabin: 'LH-302',
      cohort: 'S6 CSE Sec A (Rolls 01-18)',
      assignedMentees: 18,
      status: 'Quorum Complete',
    },
    {
      id: 'm-2',
      mentor: 'Dr. Sunitha Nair',
      title: 'Professor & Class Tutor',
      cabin: 'LH-305',
      cohort: 'S6 CSE Sec A (Rolls 19-36)',
      assignedMentees: 18,
      status: 'Quorum Complete',
    },
    {
      id: 'm-3',
      mentor: 'Prof. Antony Varghese',
      title: 'Assoc. Professor',
      cabin: 'LH-201',
      cohort: 'S6 CSE Sec B (Rolls 01-20)',
      assignedMentees: 20,
      status: 'Quorum Complete',
    },
  ];

  return (
    <View style={styles.container}>
      <AppHeader title="Curriculum & Mentorship" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <GlassCard borderRadius={9999} padding={5} style={styles.tabsDock}>
          <View style={styles.tabBar}>
            {[
              { id: 'courses', label: 'Course Allocations' },
              { id: 'mentors', label: 'Mentorship Batches' },
            ].map((t) => {
              const isSelected = activeTab === t.id;
              return (
                <Pressable
                  key={t.id}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: isSelected }}
                  style={[
                    styles.tabItem,
                    isSelected && { backgroundColor: roleAccent.color },
                  ]}
                  onPress={() => {
                    triggerHaptic('selection');
                    setActiveTab(t.id);
                  }}
                >
                  <Text
                    style={[
                      styles.tabText,
                      { color: isSelected ? '#FFFFFF' : colors.textSecondary },
                    ]}
                  >
                    {t.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </GlassCard>

        {activeTab === 'courses' ? (
          <>
            <GlassSectionHeader
              title="Assigned Subject Offerings"
              actionLabel="+ Allocate"
              onActionPress={() => showToast('Allocation modification requires CoE unlock key')}
            />

            <View style={styles.list}>
              {courseAllocations.map((item) => (
                <GlassListCard key={item.id} borderRadius={22} padding={16}>
                  <View style={styles.cardHeader}>
                    <View style={{ flex: 1, paddingRight: 8 }}>
                      <Text style={[styles.courseCode, { color: roleAccent.color }]}>
                        {item.code} • {item.credits} Credits
                      </Text>
                      <Text style={[styles.courseTitle, { color: colors.textPrimary }]}>
                        {item.title}
                      </Text>
                    </View>
                    <View style={[styles.cohortPill, { backgroundColor: roleAccent.soft }]}>
                      <Text style={[styles.cohortPillText, { color: roleAccent.color }]}>
                        {item.cohort}
                      </Text>
                    </View>
                  </View>

                  <View style={[styles.divider, { backgroundColor: colors.glassBorderSubtle }]} />

                  <View style={styles.cardFooter}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.footLabel, { color: colors.textMuted }]}>
                        Assigned Instructor
                      </Text>
                      <Text style={[styles.footVal, { color: colors.textPrimary }]}>
                        {item.faculty} ({item.dept})
                      </Text>
                    </View>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Verify workload ledger for ${item.code}`}
                      style={[
                        styles.editBtn,
                        { backgroundColor: colors.surfaceSubtle, borderColor: colors.glassBorderSubtle },
                      ]}
                      onPress={() => {
                        triggerHaptic('selection');
                        showToast(`Workload ledger verified for ${item.code}`);
                      }}
                    >
                      <MaterialIcons name="edit" size={14} color={roleAccent.color} />
                    </Pressable>
                  </View>
                </GlassListCard>
              ))}
            </View>
          </>
        ) : (
          <>
            <GlassSectionHeader
              title="Proctorial Governance Batches"
              actionLabel="Auto-Balance"
              onActionPress={() => showToast('Opened automatic mentor cohort distributor')}
            />

            <View style={styles.list}>
              {mentorAllocations.map((m) => (
                <GlassListCard key={m.id} borderRadius={22} padding={16}>
                  <View style={styles.cardHeader}>
                    <View style={{ flex: 1, paddingRight: 8 }}>
                      <Text style={[styles.courseTitle, { color: colors.textPrimary }]}>
                        {m.mentor}
                      </Text>
                      <Text style={[styles.footLabel, { color: colors.textMuted }]}>
                        {m.title} • Cabin {m.cabin}
                      </Text>
                    </View>
                    <View style={[styles.cohortPill, { backgroundColor: colors.successBg }]}>
                      <Text style={[styles.cohortPillText, { color: colors.emerald }]}>
                        {m.assignedMentees} Scholars
                      </Text>
                    </View>
                  </View>

                  <View style={[styles.divider, { backgroundColor: colors.glassBorderSubtle }]} />

                  <View style={styles.cardFooter}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.footLabel, { color: colors.textMuted }]}>
                        Assigned Cohort
                      </Text>
                      <Text style={[styles.footVal, { color: colors.textPrimary }]}>{m.cohort}</Text>
                    </View>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Sync mentee allocation for ${m.mentor}`}
                      style={[
                        styles.editBtn,
                        { backgroundColor: colors.surfaceSubtle, borderColor: colors.glassBorderSubtle },
                      ]}
                      onPress={() => {
                        triggerHaptic('selection');
                        showToast(`Mentee allocation roster synced for ${m.mentor}`);
                      }}
                    >
                      <MaterialIcons name="swap-vert" size={16} color={roleAccent.color} />
                    </Pressable>
                  </View>
                </GlassListCard>
              ))}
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
  tabsDock: { marginBottom: 18 },
  tabBar: { flexDirection: 'row', gap: 6 },
  tabItem: { flex: 1, paddingVertical: 9, borderRadius: 9999, alignItems: 'center' },
  tabText: { fontSize: 12, fontWeight: '700' },
  list: { gap: 12 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  courseCode: { fontSize: 11.5, fontWeight: '800', marginBottom: 2 },
  courseTitle: { fontSize: 15, fontWeight: '700' },
  cohortPill: { paddingHorizontal: 9, paddingVertical: 3.5, borderRadius: 9999 },
  cohortPillText: { fontSize: 10, fontWeight: '700' },
  divider: { height: 1, marginVertical: 12 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  footLabel: { fontSize: 10.5, fontWeight: '600' },
  footVal: { fontSize: 12.5, fontWeight: '600', marginTop: 2 },
  editBtn: { width: 34, height: 34, borderRadius: 17, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginLeft: 10 },
});
