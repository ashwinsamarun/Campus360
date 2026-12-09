import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  TextInput,
  RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import { useRoleAccent } from '../../hooks/useRoleAccent';
import { useRefreshState } from '../../hooks/useRefreshState';
import AppHeader from '../../components/AppHeader';
import GlassCard from '../../components/GlassCard';
import { GlassHeroCard, GlassListCard } from '../../components/CelestialGlass';
import GlassProgressBar from '../../components/GlassProgressBar';
import AnimatedMetricText from '../../components/AnimatedMetricText';
import EmptyStateCard from '../../components/EmptyStateCard';
import { SkeletonList } from '../../components/SkeletonLoader';
import CustomButton from '../../components/CustomButton';
import { triggerHaptic } from '../../utils/haptics';

export default function LiveAttendanceScreen({ navigation }) {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('faculty_teacher');
  const insets = useSafeAreaInsets();
  const {
    facultyRoster,
    toggleAttendanceStatus,
    markAllPresent,
    showToast,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const { refreshing, onRefresh } = useRefreshState('Live roster refreshed', showToast, 600);

  const canGoBack = Boolean(navigation?.canGoBack && navigation.canGoBack());

  // Quorum calculations
  const totalEnrolled = 44;
  const currentPresent = facultyRoster.filter((s) => s.currentStatus === 'P').length;
  const currentAbsent = facultyRoster.filter((s) => s.currentStatus === 'A').length;
  const currentDL = facultyRoster.filter((s) => s.currentStatus === 'DL').length;
  const effectivePresent = currentPresent + (44 - facultyRoster.length);
  const quorumPercentage = ((effectivePresent / totalEnrolled) * 100).toFixed(1);

  const filteredRoster = useMemo(
    () =>
      facultyRoster.filter((student) => {
        const matchesSearch =
          student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          student.rollNo.toLowerCase().includes(searchQuery.toLowerCase());

        if (!matchesSearch) return false;
        if (activeFilter === 'Absentees') return student.currentStatus === 'A';
        if (activeFilter === 'Duty Leave') return student.currentStatus === 'DL';
        if (activeFilter === 'Critical') return student.attendance < 75;
        return true;
      }),
    [facultyRoster, searchQuery, activeFilter]
  );

  const handleFinalize = () => {
    triggerHaptic('success');
    showToast('Session #39 attendance verified and transmitted to CoE office');
    if (canGoBack) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('Home');
    }
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Live Attendance"
        showBack={canGoBack}
        navigation={navigation}
      />

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: canGoBack ? 120 : 185 },
        ]}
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
          <SkeletonList count={5} style={{ paddingTop: 6 }} />
        ) : (
          <>
            {/* Session Title Strip */}
            <View style={styles.sessionHeadingRow}>
              <View style={{ flex: 1 }}>
                <View style={styles.terminalBadgeRow}>
                  <View style={[styles.livePulsePill, { backgroundColor: roleAccent.soft }]}>
                    <View style={[styles.livePulseDot, { backgroundColor: roleAccent.color }]} />
                    <Text style={[styles.livePulseText, { color: roleAccent.color }]}>LIVE TERMINAL</Text>
                  </View>
                  <Text style={[styles.sessionSub, { color: colors.textMuted }]}>Session #39 / 44</Text>
                </View>
                <Text style={[styles.courseTitle, { color: colors.textPrimary }]}>
                  CS601: Distributed Systems
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Save attendance draft locally"
                style={[
                  styles.saveDraftBtn,
                  { backgroundColor: colors.glassSurface, borderColor: colors.glassBorder },
                ]}
                onPress={() => {
                  triggerHaptic('selection');
                  showToast('Attendance draft saved locally');
                }}
              >
                <Ionicons name="save-outline" size={17} color={roleAccent.color} />
              </Pressable>
            </View>

            {/* Real-Time Quorum HUD */}
            <GlassHeroCard borderRadius={24} style={styles.quorumHudCard}>
              <View style={styles.hudTopRow}>
                <View>
                  <Text style={[styles.hudLabel, { color: colors.textMuted }]}>
                    SESSION QUORUM RATIO
                  </Text>
                  <AnimatedMetricText
                    value={`${effectivePresent} / ${totalEnrolled} Present`}
                    style={[styles.hudRatioText, { color: colors.emerald }]}
                  />
                </View>

                <View style={styles.hudPercentageBadge}>
                  <AnimatedMetricText
                    value={`${quorumPercentage}%`}
                    style={[styles.hudPercentNumber, { color: colors.emerald }]}
                  />
                  <Text style={[styles.hudPercentSub, { color: colors.textMuted }]}>
                    Session Quorum
                  </Text>
                </View>
              </View>

              <View style={{ marginBottom: 12 }}>
                <GlassProgressBar
                  value={Number(quorumPercentage)}
                  max={100}
                  thresholdPct={75}
                  showValue={false}
                  color={Number(quorumPercentage) >= 75 ? roleAccent.color : colors.danger}
                />
              </View>

              <View style={styles.hudCountersRow}>
                <View style={styles.counterBox}>
                  <View style={[styles.counterDot, { backgroundColor: colors.emerald }]} />
                  <Text style={[styles.counterVal, { color: colors.emerald }]}>
                    {currentPresent} Present
                  </Text>
                </View>

                <View style={styles.counterBox}>
                  <View style={[styles.counterDot, { backgroundColor: colors.danger }]} />
                  <Text style={[styles.counterVal, { color: colors.danger }]}>
                    {currentAbsent} Absent
                  </Text>
                </View>

                <View style={styles.counterBox}>
                  <View style={[styles.counterDot, { backgroundColor: colors.amber }]} />
                  <Text style={[styles.counterVal, { color: colors.amber }]}>
                    {currentDL} Duty Leave
                  </Text>
                </View>
              </View>
            </GlassHeroCard>

            {/* Batch Operations Bar */}
            <View style={styles.batchActionsRow}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Mark all students present"
                style={({ pressed }) => [
                  styles.batchBtn,
                  {
                    backgroundColor: colors.emerald,
                    opacity: pressed ? 0.85 : 1,
                  },
                ]}
                onPress={() => {
                  triggerHaptic('success');
                  markAllPresent();
                  showToast('All enrolled students marked Present');
                }}
              >
                <Ionicons name="checkmark-done" size={16} color="#FFFFFF" style={{ marginRight: 6 }} />
                <Text style={styles.batchBtnText}>Mark All Present</Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Reset roster to default"
                style={({ pressed }) => [
                  styles.resetBtn,
                  {
                    backgroundColor: colors.glassSurface,
                    borderColor: colors.cardBorder,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
                onPress={() => {
                  triggerHaptic('selection');
                  facultyRoster.forEach((s) => toggleAttendanceStatus(s.id, 'P'));
                  showToast('Roster reset to default');
                }}
              >
                <Ionicons name="refresh" size={16} color={colors.textSecondary} />
                <Text style={[styles.resetBtnText, { color: colors.textSecondary }]}>Reset</Text>
              </Pressable>
            </View>

            {/* Glass Search Input */}
            <GlassCard borderRadius={18} padding={0} style={styles.searchCard}>
              <View style={styles.searchBox}>
                <Ionicons name="search" size={18} color={colors.textMuted} />
                <TextInput
                  placeholder="Search by student name or roll number..."
                  placeholderTextColor={colors.textMuted}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  style={[styles.searchInput, { color: colors.textPrimary }]}
                />
                {searchQuery.length > 0 && (
                  <Pressable onPress={() => setSearchQuery('')}>
                    <Ionicons name="close-circle" size={16} color={colors.textMuted} />
                  </Pressable>
                )}
              </View>
            </GlassCard>

            {/* Filter Chips */}
            <View style={styles.filterChipsRow}>
              {['All', 'Absentees', 'Duty Leave', 'Critical'].map((filter) => {
                const isSelected = activeFilter === filter;
                return (
                  <Pressable
                    key={filter}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    style={[
                      styles.filterChip,
                      {
                        backgroundColor: isSelected ? roleAccent.color : colors.glassSurface,
                        borderColor: isSelected ? roleAccent.color : colors.cardBorder,
                      },
                    ]}
                    onPress={() => {
                      triggerHaptic('selection');
                      setActiveFilter(filter);
                    }}
                  >
                    <Text
                      style={[
                        styles.filterChipText,
                        { color: isSelected ? '#FFFFFF' : colors.textPrimary },
                      ]}
                    >
                      {filter}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* Interactive Student Roster Cards */}
            {filteredRoster.length === 0 ? (
              <EmptyStateCard
                icon="people-outline"
                title="No Matching Students"
                message="Adjust your search query or switch filter tabs to view enrolled scholars."
                actionLabel="Reset Filters"
                onAction={() => {
                  setSearchQuery('');
                  setActiveFilter('All');
                }}
              />
            ) : (
              <View style={styles.rosterList}>
                {filteredRoster.map((student) => {
                  const isPresent = student.currentStatus === 'P';
                  const isAbsent = student.currentStatus === 'A';
                  const isDL = student.currentStatus === 'DL';
                  const isCritical = student.attendance < 75;

                  return (
                    <GlassListCard
                      key={student.id}
                      borderRadius={20}
                      padding={14}
                      style={
                        isAbsent
                          ? { borderColor: colors.dangerBorder }
                          : isDL
                          ? { borderColor: colors.warningBorder }
                          : undefined
                      }
                    >
                      <View style={styles.studentInfoRow}>
                        <Image source={student.avatar} style={styles.rosterAvatar} />
                        <View style={{ flex: 1, marginLeft: 12 }}>
                          <View style={styles.studentNameLine}>
                            <Text style={[styles.studentRosterName, { color: colors.textPrimary }]}>
                              {student.name}
                            </Text>
                            {isCritical && (
                              <View style={[styles.criticalPill, { backgroundColor: colors.dangerBg }]}>
                                <Text style={[styles.criticalPillText, { color: colors.danger }]}>
                                  &lt;75% Shortage
                                </Text>
                              </View>
                            )}
                          </View>

                          <Text style={[styles.studentRosterRoll, { color: colors.textMuted }]}>
                            Roll: {student.rollNo} • Sem Attendance:{' '}
                            <Text
                              style={{
                                fontWeight: '700',
                                color: isCritical ? colors.danger : colors.emerald,
                              }}
                            >
                              {student.attendance}%
                            </Text>
                          </Text>
                        </View>
                      </View>

                      <View
                        style={[
                          styles.segmentedControl,
                          {
                            backgroundColor: colors.surfaceSecondary,
                            borderColor: colors.glassBorderSubtle,
                          },
                        ]}
                      >
                        <Pressable
                          accessibilityRole="button"
                          accessibilityState={{ selected: isPresent }}
                          style={[
                            styles.segmentBtn,
                            { backgroundColor: isPresent ? colors.emerald : 'transparent' },
                          ]}
                          onPress={() => {
                            triggerHaptic('selection');
                            toggleAttendanceStatus(student.id, 'P');
                          }}
                        >
                          <Ionicons
                            name="checkmark-circle"
                            size={14}
                            color={isPresent ? '#FFFFFF' : colors.textMuted}
                          />
                          <Text
                            style={[
                              styles.segmentBtnText,
                              { color: isPresent ? '#FFFFFF' : colors.textSecondary },
                            ]}
                          >
                            Present
                          </Text>
                        </Pressable>

                        <Pressable
                          accessibilityRole="button"
                          accessibilityState={{ selected: isAbsent }}
                          style={[
                            styles.segmentBtn,
                            { backgroundColor: isAbsent ? colors.danger : 'transparent' },
                          ]}
                          onPress={() => {
                            triggerHaptic('selection');
                            toggleAttendanceStatus(student.id, 'A');
                          }}
                        >
                          <Ionicons
                            name="close-circle"
                            size={14}
                            color={isAbsent ? '#FFFFFF' : colors.textMuted}
                          />
                          <Text
                            style={[
                              styles.segmentBtnText,
                              { color: isAbsent ? '#FFFFFF' : colors.textSecondary },
                            ]}
                          >
                            Absent
                          </Text>
                        </Pressable>

                        <Pressable
                          accessibilityRole="button"
                          accessibilityState={{ selected: isDL }}
                          style={[
                            styles.segmentBtn,
                            { backgroundColor: isDL ? colors.amber : 'transparent' },
                          ]}
                          onPress={() => {
                            triggerHaptic('selection');
                            toggleAttendanceStatus(student.id, 'DL');
                          }}
                        >
                          <Ionicons
                            name="document-text"
                            size={14}
                            color={isDL ? '#FFFFFF' : colors.textMuted}
                          />
                          <Text
                            style={[
                              styles.segmentBtnText,
                              { color: isDL ? '#FFFFFF' : colors.textSecondary },
                            ]}
                          >
                            Duty Leave
                          </Text>
                        </Pressable>
                      </View>
                    </GlassListCard>
                  );
                })}
              </View>
            )}

            {/* Action Finalize Dock */}
            <GlassCard variant="elevated" borderRadius={24} padding={16} style={styles.submitDock}>
              <View style={styles.stickyRow}>
                <View style={{ flex: 1, marginRight: 10 }}>
                  <Text style={[styles.stickyMetaTitle, { color: colors.textPrimary }]}>
                    {effectivePresent} / {totalEnrolled} Verified
                  </Text>
                  <Text style={[styles.stickyMetaSub, { color: colors.textMuted }]}>
                    {currentAbsent} Absentees • {currentDL} Duty Leaves
                  </Text>
                </View>

                <CustomButton
                  title="Finalize"
                  variant="primary"
                  size="sm"
                  icon={<Ionicons name="checkmark-done-circle" size={16} color="#FFFFFF" />}
                  onPress={handleFinalize}
                />
              </View>
            </GlassCard>

            {!canGoBack && <View style={{ height: Math.max(insets.bottom, 12) }} />}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10 },
  sessionHeadingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  terminalBadgeRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  livePulsePill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 9999 },
  livePulseDot: { width: 6, height: 6, borderRadius: 3, marginRight: 5 },
  livePulseText: { fontSize: 9.5, fontWeight: '800', letterSpacing: 0.4 },
  sessionSub: { fontSize: 11, fontWeight: '500' },
  courseTitle: { fontSize: 17, fontWeight: '700', marginTop: 4 },
  saveDraftBtn: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  quorumHudCard: { marginBottom: 14 },
  hudTopRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 },
  hudLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  hudRatioText: { fontSize: 18, fontWeight: '800', marginTop: 2 },
  hudPercentageBadge: { alignItems: 'flex-end' },
  hudPercentNumber: { fontSize: 24, fontWeight: '800' },
  hudPercentSub: { fontSize: 10.5, fontWeight: '600' },
  progressBarTrack: { height: 7, borderRadius: 4, overflow: 'hidden', marginBottom: 12 },
  progressBarFill: { height: '100%', borderRadius: 4 },
  hudCountersRow: { flexDirection: 'row', justifyContent: 'space-between' },
  counterBox: { flexDirection: 'row', alignItems: 'center' },
  counterDot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  counterVal: { fontSize: 11.5, fontWeight: '700' },
  batchActionsRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  batchBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderRadius: 9999 },
  batchBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  resetBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, borderRadius: 9999, borderWidth: 1 },
  resetBtnText: { fontSize: 12, fontWeight: '700', marginLeft: 5 },
  searchCard: { marginBottom: 12 },
  searchBox: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 11 },
  searchInput: { flex: 1, fontSize: 13, fontWeight: '500', marginLeft: 8 },
  filterChipsRow: { flexDirection: 'row', gap: 8, marginBottom: 16, flexWrap: 'wrap' },
  filterChip: { paddingHorizontal: 13, paddingVertical: 7, borderRadius: 9999, borderWidth: 1 },
  filterChipText: { fontSize: 11.5, fontWeight: '700' },
  rosterList: { gap: 10, marginBottom: 18 },
  studentInfoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  rosterAvatar: { width: 44, height: 44, borderRadius: 22 },
  studentNameLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  studentRosterName: { fontSize: 14.5, fontWeight: '700' },
  criticalPill: { paddingHorizontal: 7, paddingVertical: 2.5, borderRadius: 9999 },
  criticalPillText: { fontSize: 9.5, fontWeight: '800' },
  studentRosterRoll: { fontSize: 11.5, marginTop: 2 },
  segmentedControl: { flexDirection: 'row', borderRadius: 12, borderWidth: 1, padding: 3, gap: 4 },
  segmentBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 8, borderRadius: 9, gap: 4 },
  segmentBtnText: { fontSize: 11.5, fontWeight: '700' },
  submitDock: { marginBottom: 8 },
  stickyRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  stickyMetaTitle: { fontSize: 14.5, fontWeight: '700' },
  stickyMetaSub: { fontSize: 11.5, marginTop: 2 },
});
