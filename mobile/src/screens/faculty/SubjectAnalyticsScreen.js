import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import { useRoleAccent } from '../../hooks/useRoleAccent';
import { useRefreshState } from '../../hooks/useRefreshState';
import AppHeader from '../../components/AppHeader';
import GlassCard from '../../components/GlassCard';
import { GlassHeroCard, GlassMetricCard, GlassListCard, GlassProgressCard } from '../../components/CelestialGlass';
import GlassProgressBar from '../../components/GlassProgressBar';
import AnimatedMetricText from '../../components/AnimatedMetricText';
import EmptyStateCard from '../../components/EmptyStateCard';
import { SkeletonList } from '../../components/SkeletonLoader';
import CustomButton from '../../components/CustomButton';
import { triggerHaptic } from '../../utils/haptics';

export default function SubjectAnalyticsScreen() {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('faculty_teacher');
  const {
    gradebookLedger,
    setCoeModalVisible,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState('Overview');
  const [searchQuery, setSearchQuery] = useState('');
  const { refreshing, onRefresh } = useRefreshState('Subject analytics refreshed', showToast, 600);

  // CO-PO Attainment data
  const coPoData = [
    {
      co: 'CO1',
      title: 'Distributed System Foundations & RPC Models',
      target: 80,
      attained: 88,
      status: 'Attained (Level 3)',
      color: colors.emerald,
    },
    {
      co: 'CO2',
      title: 'Consensus Protocols (Paxos, Raft, Byzantine)',
      target: 75,
      attained: 82,
      status: 'Attained (Level 3)',
      color: colors.emerald,
    },
    {
      co: 'CO3',
      title: 'Fault Tolerance & Distributed Replication',
      target: 75,
      attained: 76,
      status: 'Attained (Level 2)',
      color: colors.accentBlue,
    },
    {
      co: 'CO4',
      title: 'Distributed File Systems & Peer-to-Peer Networks',
      target: 80,
      attained: 85,
      status: 'Attained (Level 3)',
      color: colors.emerald,
    },
  ];

  const filteredLedger = useMemo(
    () =>
      gradebookLedger.filter(
        (row) =>
          row.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          row.rollNo.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [gradebookLedger, searchQuery]
  );

  return (
    <View style={styles.container}>
      <AppHeader title="Subject Analytics" />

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
            {/* Top Floating Segmented Tabs */}
            <GlassCard borderRadius={9999} padding={5} style={styles.tabsDock}>
              <View style={styles.tabsBar}>
                {['Overview', 'Gradebook Matrix', 'CO-PO Attainment'].map((tab) => {
                  const isSelected = activeTab === tab;
                  return (
                    <Pressable
                      key={tab}
                      accessibilityRole="tab"
                      accessibilityState={{ selected: isSelected }}
                      style={[
                        styles.tabItem,
                        isSelected && { backgroundColor: roleAccent.color },
                      ]}
                      onPress={() => {
                        triggerHaptic('selection');
                        setActiveTab(tab);
                      }}
                    >
                      <Text
                        style={[
                          styles.tabItemText,
                          { color: isSelected ? '#FFFFFF' : colors.textSecondary },
                        ]}
                        numberOfLines={1}
                      >
                        {tab}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </GlassCard>

            {activeTab === 'Overview' && (
              <View>
                <View style={styles.telemetryGrid}>
                  <GlassMetricCard borderRadius={22} padding={16} style={styles.telemetryCard}>
                    <Text style={[styles.telemetryLabel, { color: colors.textMuted }]}>
                      QUORUM MEAN
                    </Text>
                    <AnimatedMetricText value="88.6%" style={[styles.telemetryVal, { color: colors.emerald }]} />
                    <Text style={[styles.telemetrySub, { color: colors.textSecondary }]}>
                      39 / 44 Sessions held
                    </Text>
                  </GlassMetricCard>

                  <GlassMetricCard borderRadius={22} padding={16} style={styles.telemetryCard}>
                    <Text style={[styles.telemetryLabel, { color: colors.textMuted }]}>
                      CIA 1 MEAN
                    </Text>
                    <AnimatedMetricText value="42.4 / 50" style={[styles.telemetryVal, { color: roleAccent.color }]} />
                    <Text style={[styles.telemetrySub, { color: colors.textSecondary }]}>
                      84.8% Aggregate Score
                    </Text>
                  </GlassMetricCard>

                  <GlassMetricCard borderRadius={22} padding={16} style={styles.telemetryCard}>
                    <Text style={[styles.telemetryLabel, { color: colors.textMuted }]}>
                      ESE ELIGIBILITY
                    </Text>
                    <AnimatedMetricText value="97.7%" style={[styles.telemetryVal, { color: colors.emerald }]} />
                    <Text style={[styles.telemetrySub, { color: colors.textSecondary }]}>
                      43 of 44 Qualified
                    </Text>
                  </GlassMetricCard>

                  <GlassMetricCard borderRadius={22} padding={16} style={styles.telemetryCard}>
                    <Text style={[styles.telemetryLabel, { color: colors.textMuted }]}>
                      AT-RISK DEFICIT
                    </Text>
                    <AnimatedMetricText value="01" style={[styles.telemetryVal, { color: colors.danger }]} />
                    <Text style={[styles.telemetrySub, { color: colors.danger }]}>
                      Student &lt; 75%
                    </Text>
                  </GlassMetricCard>
                </View>

                <GlassHeroCard borderRadius={24} style={styles.histogramCard}>
                  <View style={styles.histogramHeader}>
                    <Ionicons name="bar-chart" size={18} color={roleAccent.color} />
                    <Text style={[styles.histogramTitle, { color: colors.textPrimary }]}>
                      CIA 1 Grade Score Distribution
                    </Text>
                  </View>
                  <Text style={[styles.histogramSub, { color: colors.textMuted }]}>
                    Bell curve distribution of 44 enrolled scholars
                  </Text>

                  <View style={styles.barsList}>
                    {[
                      { range: '45 - 50 (O Tier)', count: 18, pctNum: 41, color: colors.emerald },
                      { range: '40 - 44 (A+ Tier)', count: 16, pctNum: 36, color: roleAccent.color },
                      { range: '35 - 39 (A Tier)', count: 7, pctNum: 16, color: colors.accentLavender },
                      { range: '30 - 34 (B+ Tier)', count: 2, pctNum: 5, color: colors.amber },
                      { range: '< 30 (Remedial)', count: 1, pctNum: 2, color: colors.danger },
                    ].map((tier, idx) => (
                      <GlassProgressBar
                        key={idx}
                        label={tier.range}
                        value={tier.pctNum}
                        max={100}
                        suffix={`% (${tier.count})`}
                        color={tier.color}
                      />
                    ))}
                  </View>
                </GlassHeroCard>
              </View>
            )}

            {activeTab === 'Gradebook Matrix' && (
              <View>
                <GlassCard borderRadius={18} padding={0} style={styles.searchCard}>
                  <View style={styles.searchBox}>
                    <Ionicons name="search" size={18} color={colors.textMuted} />
                    <TextInput
                      placeholder="Search ledger by name or roll..."
                      placeholderTextColor={colors.textMuted}
                      value={searchQuery}
                      onChangeText={setSearchQuery}
                      style={[styles.searchInput, { color: colors.textPrimary }]}
                    />
                  </View>
                </GlassCard>

                {filteredLedger.length === 0 ? (
                  <EmptyStateCard
                    icon="search-outline"
                    title="No Ledger Matches"
                    message="No enrolled scholar matched that name or roll number in this cohort."
                    actionLabel="Clear Search"
                    onAction={() => setSearchQuery('')}
                  />
                ) : (
                  <View style={styles.ledgerList}>
                    {filteredLedger.map((row) => {
                      const isHigh = row.projectedGrade === 'O' || row.projectedGrade === 'A+';
                      return (
                        <GlassListCard key={row.rollNo} borderRadius={22} padding={16}>
                          <View style={styles.ledgerCardHeader}>
                            <View>
                              <Text style={[styles.ledgerStudentName, { color: colors.textPrimary }]}>
                                {row.name}
                              </Text>
                              <Text style={[styles.ledgerRoll, { color: colors.textMuted }]}>
                                {row.rollNo} • Attd: {row.attendance}%
                              </Text>
                            </View>

                            <View
                              style={[
                                styles.projectedGradeBadge,
                                { backgroundColor: isHigh ? colors.successBg : roleAccent.soft },
                              ]}
                            >
                              <Text
                                style={[
                                  styles.projectedGradeText,
                                  { color: isHigh ? colors.emerald : roleAccent.color },
                                ]}
                              >
                                Grade {row.projectedGrade}
                              </Text>
                            </View>
                          </View>

                          <View
                            style={[
                              styles.marksGrid,
                              {
                                backgroundColor: colors.surfaceSecondary,
                                borderColor: colors.glassBorderSubtle,
                              },
                            ]}
                          >
                            <View style={styles.markCell}>
                              <Text style={[styles.markCellLabel, { color: colors.textMuted }]}>
                                CIA 1 (50)
                              </Text>
                              <Text style={[styles.markCellVal, { color: colors.textPrimary }]}>
                                {row.cia1}
                              </Text>
                            </View>

                            <View style={styles.markCell}>
                              <Text style={[styles.markCellLabel, { color: colors.textMuted }]}>
                                CIA 2 (50)
                              </Text>
                              <Text style={[styles.markCellVal, { color: colors.textPrimary }]}>
                                {row.cia2}
                              </Text>
                            </View>

                            <View style={styles.markCell}>
                              <Text style={[styles.markCellLabel, { color: colors.textMuted }]}>
                                Assign (20)
                              </Text>
                              <Text style={[styles.markCellVal, { color: colors.textPrimary }]}>
                                {row.assignment}
                              </Text>
                            </View>

                            <View style={styles.markCell}>
                              <Text style={[styles.markCellLabel, { color: colors.textMuted }]}>
                                Total (100)
                              </Text>
                              <Text style={[styles.markCellVal, { color: roleAccent.color }]}>
                                {row.total}
                              </Text>
                            </View>
                          </View>
                        </GlassListCard>
                      );
                    })}
                  </View>
                )}
              </View>
            )}

            {activeTab === 'CO-PO Attainment' && (
              <View style={styles.coPoList}>
                <GlassHeroCard borderRadius={22} padding={16}>
                  <View style={styles.nbaBannerRow}>
                    <Ionicons name="shield-checkmark" size={20} color={roleAccent.color} />
                    <View style={{ flex: 1, marginLeft: 10 }}>
                      <Text style={[styles.nbaTitle, { color: roleAccent.color }]}>
                        NBA Tier-1 OBE Compliance
                      </Text>
                      <Text style={[styles.nbaSub, { color: colors.textSecondary }]}>
                        Course Outcomes mapped to Program Outcomes (PO1 - PO12)
                      </Text>
                    </View>
                  </View>
                </GlassHeroCard>

                {coPoData.map((co) => (
                  <GlassProgressCard key={co.co} borderRadius={22} padding={16}>
                    <View style={styles.coHeader}>
                      <View style={[styles.coBadge, { backgroundColor: roleAccent.soft }]}>
                        <Text style={[styles.coBadgeText, { color: roleAccent.color }]}>
                          {co.co}
                        </Text>
                      </View>
                      <Text style={[styles.coCardTitle, { color: colors.textPrimary }]}>
                        {co.title}
                      </Text>
                    </View>

                    <View style={styles.coAttainRow}>
                      <Text style={[styles.coAttainLabel, { color: colors.textMuted }]}>
                        Target Threshold: {co.target}%
                      </Text>
                      <View style={[styles.coLevelPill, { backgroundColor: colors.successBg }]}>
                        <Text style={[styles.coLevelText, { color: colors.emerald }]}>
                          {co.status}
                        </Text>
                      </View>
                    </View>

                    <GlassProgressBar
                      label={`${co.co} Attainment`}
                      value={co.attained}
                      max={100}
                      suffix="%"
                      thresholdPct={co.target}
                      color={co.color}
                    />
                  </GlassProgressCard>
                ))}
              </View>
            )}
          </>
        )}

        {/* CoE Compliance & Export Dock */}
        <View style={styles.coeActionsDock}>
          <CustomButton
            title="Export Gradebook Sheet (CoE Format)"
            variant="secondary"
            icon={<Ionicons name="document-text-outline" size={18} color={colors.textPrimary} />}
            onPress={() => setCoeModalVisible(true)}
          />

          <CustomButton
            title="Submit & Lock CIA to CoE Office"
            variant="primary"
            icon={<Ionicons name="lock-closed" size={16} color="#FFFFFF" />}
            onPress={() => {
              triggerHaptic('success');
              showToast('CIA Marks locked and submitted to CoE Office');
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 115 },
  tabsDock: { marginBottom: 16 },
  tabsBar: { flexDirection: 'row', gap: 4 },
  tabItem: { flex: 1, paddingVertical: 9, paddingHorizontal: 6, borderRadius: 9999, alignItems: 'center' },
  tabItemText: { fontSize: 11.5, fontWeight: '700' },
  telemetryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 18 },
  telemetryCard: { width: '48%' },
  telemetryLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  telemetryVal: { fontSize: 23, fontWeight: '800', marginVertical: 4 },
  telemetrySub: { fontSize: 11 },
  histogramCard: { marginBottom: 20 },
  histogramHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  histogramTitle: { fontSize: 15, fontWeight: '700' },
  histogramSub: { fontSize: 11.5, marginTop: 2, marginBottom: 16 },
  barsList: { gap: 12 },
  barLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  barRange: { fontSize: 12, fontWeight: '600' },
  barCount: { fontSize: 11.5, fontWeight: '700' },
  barTrack: { height: 7, borderRadius: 4, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 4 },
  searchCard: { marginBottom: 14 },
  searchBox: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 11 },
  searchInput: { flex: 1, fontSize: 13, fontWeight: '500', marginLeft: 8 },
  ledgerList: { gap: 12, marginBottom: 20 },
  ledgerCardHeader: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 },
  ledgerStudentName: { fontSize: 14.5, fontWeight: '700' },
  ledgerRoll: { fontSize: 11.5, marginTop: 2 },
  projectedGradeBadge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 9999 },
  projectedGradeText: { fontSize: 11.5, fontWeight: '800' },
  marksGrid: { flexDirection: 'row', borderRadius: 14, borderWidth: 1, padding: 11 },
  markCell: { flex: 1, alignItems: 'center' },
  markCellLabel: { fontSize: 10, fontWeight: '600' },
  markCellVal: { fontSize: 15.5, fontWeight: '800', marginTop: 2 },
  coPoList: { gap: 12, marginBottom: 20 },
  nbaBannerRow: { flexDirection: 'row', alignItems: 'center' },
  nbaTitle: { fontSize: 13.5, fontWeight: '700' },
  nbaSub: { fontSize: 11.5, marginTop: 2 },
  coHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  coBadge: { paddingHorizontal: 9, paddingVertical: 3.5, borderRadius: 9999 },
  coBadgeText: { fontSize: 11, fontWeight: '800' },
  coCardTitle: { fontSize: 13.5, fontWeight: '700', flex: 1 },
  coAttainRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  coAttainLabel: { fontSize: 11.5, fontWeight: '600' },
  coAttainedVal: { fontSize: 15.5, fontWeight: '800', marginTop: 2 },
  coLevelPill: { paddingHorizontal: 9, paddingVertical: 3.5, borderRadius: 9999 },
  coLevelText: { fontSize: 11, fontWeight: '700' },
  coTrack: { height: 7, borderRadius: 4, overflow: 'hidden' },
  coFill: { height: '100%', borderRadius: 4 },
  coeActionsDock: { gap: 10, marginTop: 6 },
});
