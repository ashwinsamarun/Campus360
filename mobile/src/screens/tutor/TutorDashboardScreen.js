import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import useRoleAccent from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import { GlassHeroCard, GlassAlertCard, GlassActionTile } from '../../components/CelestialGlass';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import AnimatedMetricText from '../../components/AnimatedMetricText';
import { triggerHaptic } from '../../utils/haptics';

export default function TutorDashboardScreen({ navigation }) {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('class_tutor');
  const { facultyRoster } = useApp();

  const atRiskStudents = facultyRoster.filter((s) => s.attendance < 75);
  const atRiskCount = atRiskStudents.length;

  return (
    <View style={styles.container}>
      <AppHeader title="Class Tutor Desk" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <GlassHeroCard borderRadius={24} style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View style={{ flex: 1 }}>
              <View style={[styles.proctorPill, { backgroundColor: roleAccent.soft }]}>
                <Text style={[styles.proctorText, { color: roleAccent.color }]}>
                  PROCTOR JURISDICTION
                </Text>
              </View>
              <Text style={[styles.className, { color: colors.textPrimary }]}>
                Bachelor of Computer Applications
              </Text>
              <Text style={[styles.classMeta, { color: colors.textSecondary }]}>
                Section A • 44 Registered Scholars • 2024–2026 Batch
              </Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.glassBorderSubtle }]} />

          <View style={styles.statsRow}>
            <View style={styles.statCol}>
              <AnimatedMetricText
                value="87.2%"
                style={[styles.statVal, { color: colors.emerald }]}
              />
              <Text style={[styles.statLabel, { color: colors.textMuted }]} numberOfLines={1}>
                Mean Quorum
              </Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.glassBorderSubtle }]} />
            <View style={styles.statCol}>
              <AnimatedMetricText
                value={`0${atRiskCount}`}
                style={[styles.statVal, { color: atRiskCount > 0 ? colors.danger : colors.emerald }]}
              />
              <Text style={[styles.statLabel, { color: colors.textMuted }]} numberOfLines={1}>
                Needs Attention
              </Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.glassBorderSubtle }]} />
            <View style={styles.statCol}>
              <AnimatedMetricText
                value="8.45"
                style={[styles.statVal, { color: roleAccent.color }]}
              />
              <Text style={[styles.statLabel, { color: colors.textMuted }]} numberOfLines={1}>
                Cohort SGPA
              </Text>
            </View>
          </View>
        </GlassHeroCard>

        {atRiskCount > 0 && (
          <GlassAlertCard
            tone="danger"
            borderRadius={22}
            style={styles.priorityCard}
            onPress={() => {
              triggerHaptic('selection');
              navigation.navigate('Monitoring');
            }}
          >
            <View style={styles.priorityHeader}>
              <Ionicons name="warning" size={18} color={colors.danger} />
              <Text style={[styles.priorityTitle, { color: colors.dangerText }]}>
                {atRiskCount} Scholars Below 75% Statutory Attendance
              </Text>
            </View>
            <Text style={[styles.prioritySub, { color: colors.textSecondary }]}>
              Immediate proctorial notice dispatch and condonation verification required.
            </Text>
          </GlassAlertCard>
        )}

        <GlassSectionHeader title="Proctorial Oversight Tools" />

        <View style={styles.gridStack}>
          <View style={styles.gridRow}>
            <GlassActionTile
              borderRadius={22}
              padding={16}
              style={styles.toolCard}
              onPress={() => navigation.navigate('My Class')}
            >
              <View style={[styles.toolIcon, { backgroundColor: roleAccent.soft }]}>
                <Ionicons name="people" size={20} color={roleAccent.color} />
              </View>
              <Text style={[styles.toolTitle, { color: colors.textPrimary }]} numberOfLines={1}>
                Student Directory
              </Text>
              <Text style={[styles.toolSub, { color: colors.textMuted }]} numberOfLines={1}>
                44 verified scholars
              </Text>
            </GlassActionTile>

            <GlassActionTile
              borderRadius={22}
              padding={16}
              style={styles.toolCard}
              onPress={() => navigation.navigate('Attendance')}
            >
              <View style={[styles.toolIcon, { backgroundColor: colors.successBg }]}>
                <Ionicons name="shield-checkmark" size={20} color={colors.emerald} />
              </View>
              <Text style={[styles.toolTitle, { color: colors.textPrimary }]} numberOfLines={1}>
                Condonation List
              </Text>
              <Text style={[styles.toolSub, { color: colors.textMuted }]} numberOfLines={1}>
                Duty leave & records
              </Text>
            </GlassActionTile>
          </View>

          <View style={styles.gridRow}>
            <GlassActionTile
              borderRadius={22}
              padding={16}
              style={styles.toolCard}
              onPress={() => navigation.navigate('Monitoring')}
            >
              <View style={[styles.toolIcon, { backgroundColor: colors.dangerBg }]}>
                <Ionicons name="warning" size={20} color={colors.danger} />
              </View>
              <Text style={[styles.toolTitle, { color: colors.textPrimary }]} numberOfLines={1}>
                Urgent Alerts
              </Text>
              <Text style={[styles.toolSub, { color: colors.textMuted }]} numberOfLines={1}>
                Notice dispatches
              </Text>
            </GlassActionTile>

            <GlassActionTile
              borderRadius={22}
              padding={16}
              style={styles.toolCard}
              onPress={() => navigation.navigate('Profile')}
            >
              <View style={[styles.toolIcon, { backgroundColor: roleAccent.soft }]}>
                <Ionicons name="ribbon-outline" size={20} color={roleAccent.color} />
              </View>
              <Text style={[styles.toolTitle, { color: colors.textPrimary }]} numberOfLines={1}>
                Proctor Profile
              </Text>
              <Text style={[styles.toolSub, { color: colors.textMuted }]} numberOfLines={1}>
                Office hours & cabin
              </Text>
            </GlassActionTile>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 115 },
  heroCard: { marginBottom: 18 },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  proctorPill: { paddingHorizontal: 10, paddingVertical: 3.5, borderRadius: 9999, alignSelf: 'flex-start', marginBottom: 8 },
  proctorText: { fontSize: 9.5, fontWeight: '800', letterSpacing: 0.5 },
  className: { fontSize: 18, fontWeight: '700', letterSpacing: -0.3 },
  classMeta: { fontSize: 12, marginTop: 3 },
  divider: { height: 1, marginVertical: 14 },
  statsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  statCol: { alignItems: 'center', flex: 1, paddingHorizontal: 4 },
  statDivider: { width: 1, height: 28 },
  statVal: { fontSize: 21, fontWeight: '800', letterSpacing: -0.5 },
  statLabel: { fontSize: 10, fontWeight: '600', marginTop: 2, textAlign: 'center' },
  priorityCard: { marginBottom: 20 },
  priorityHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  priorityTitle: { fontSize: 13.5, fontWeight: '700', flex: 1 },
  prioritySub: { fontSize: 12, lineHeight: 17 },
  gridStack: { gap: 12 },
  gridRow: { flexDirection: 'row', gap: 12, alignItems: 'stretch' },
  toolCard: { flex: 1 },
  toolIcon: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  toolTitle: { fontSize: 13.5, fontWeight: '700' },
  toolSub: { fontSize: 11, marginTop: 2 },
});
