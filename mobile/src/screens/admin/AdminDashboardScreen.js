import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import useRoleAccent from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import { GlassHeroCard, GlassListCard, GlassActionTile } from '../../components/CelestialGlass';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import AnimatedMetricText from '../../components/AnimatedMetricText';
import EmptyStateCard from '../../components/EmptyStateCard';

export default function AdminDashboardScreen({ navigation }) {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('admin');

  const institutionStats = {
    students: 1320,
    faculty: 74,
    classes: 24,
  };

  const systemAlerts = [
    {
      id: 'al-1',
      title: 'CoE Internal Marks Entry Sealed',
      subtitle: 'Continuous assessment marks lock enforced for S2, S4, S6',
      time: '15 mins ago',
      level: 'warning',
    },
    {
      id: 'al-2',
      title: 'Statutory Quorum Transmitted',
      subtitle: 'Consolidated attendance finalized across 24 cohorts',
      time: '45 mins ago',
      level: 'success',
    },
  ];

  return (
    <View style={styles.container}>
      <AppHeader title="Control Center" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <GlassHeroCard borderRadius={24} style={styles.healthCard}>
          <View style={styles.healthTop}>
            <View style={{ flex: 1 }}>
              <View style={[styles.badgeLive, { backgroundColor: colors.successBg }]}>
                <View style={[styles.greenDot, { backgroundColor: colors.emerald }]} />
                <Text style={[styles.badgeLiveText, { color: colors.emerald }]}>
                  SYSTEMS 100% OPERATIONAL
                </Text>
              </View>
              <Text style={[styles.collegeName, { color: colors.textPrimary }]}>
                Lumos Institution
              </Text>
              <Text style={[styles.schemeText, { color: colors.textSecondary }]}>
                Academic Year 2024–26
              </Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.glassBorderSubtle }]} />

          <View style={styles.statsRow}>
            <View style={styles.statCol}>
              <AnimatedMetricText
                value={String(institutionStats.students)}
                style={[styles.statNum, { color: colors.textPrimary }]}
              />
              <Text style={[styles.statLabel, { color: colors.textMuted }]} numberOfLines={1}>
                Enrolled Scholars
              </Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.glassBorderSubtle }]} />
            <View style={styles.statCol}>
              <AnimatedMetricText
                value={String(institutionStats.faculty)}
                style={[styles.statNum, { color: roleAccent.color }]}
              />
              <Text style={[styles.statLabel, { color: colors.textMuted }]} numberOfLines={1}>
                Faculty Staff
              </Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.glassBorderSubtle }]} />
            <View style={styles.statCol}>
              <AnimatedMetricText
                value={String(institutionStats.classes)}
                style={[styles.statNum, { color: colors.emerald }]}
              />
              <Text style={[styles.statLabel, { color: colors.textMuted }]} numberOfLines={1}>
                Active Cohorts
              </Text>
            </View>
          </View>
        </GlassHeroCard>

        <GlassSectionHeader title="Administrative Modules" />

        <View style={styles.gridStack}>
          <View style={styles.gridRow}>
            <GlassActionTile
              borderRadius={22}
              padding={16}
              style={styles.gridCard}
              onPress={() => navigation.navigate('Users')}
            >
              <View style={[styles.iconBox, { backgroundColor: roleAccent.soft }]}>
                <Ionicons name="people" size={20} color={roleAccent.color} />
              </View>
              <Text style={[styles.gridTitle, { color: colors.textPrimary }]} numberOfLines={1}>
                User Registry
              </Text>
              <Text style={[styles.gridSub, { color: colors.textMuted }]} numberOfLines={1}>
                1,394 Active accounts
              </Text>
            </GlassActionTile>

            <GlassActionTile
              borderRadius={22}
              padding={16}
              style={styles.gridCard}
              onPress={() => navigation.navigate('Academics')}
            >
              <View style={[styles.iconBox, { backgroundColor: roleAccent.soft }]}>
                <MaterialIcons name="school" size={20} color={roleAccent.color} />
              </View>
              <Text style={[styles.gridTitle, { color: colors.textPrimary }]} numberOfLines={1}>
                Academics
              </Text>
              <Text style={[styles.gridSub, { color: colors.textMuted }]} numberOfLines={1}>
                Curriculum & Schemes
              </Text>
            </GlassActionTile>
          </View>

          <View style={styles.gridRow}>
            <GlassActionTile
              borderRadius={22}
              padding={16}
              style={styles.gridCard}
              onPress={() => navigation.navigate('Assignments')}
            >
              <View style={[styles.iconBox, { backgroundColor: colors.successBg }]}>
                <MaterialIcons name="assignment-ind" size={20} color={colors.emerald} />
              </View>
              <Text style={[styles.gridTitle, { color: colors.textPrimary }]} numberOfLines={1}>
                Allocations
              </Text>
              <Text style={[styles.gridSub, { color: colors.textMuted }]} numberOfLines={1}>
                Proctor & Mentor Lists
              </Text>
            </GlassActionTile>

            <GlassActionTile
              borderRadius={22}
              padding={16}
              style={styles.gridCard}
              onPress={() => navigation.navigate('System')}
            >
              <View style={[styles.iconBox, { backgroundColor: roleAccent.soft }]}>
                <Ionicons name="settings-sharp" size={18} color={roleAccent.color} />
              </View>
              <Text style={[styles.gridTitle, { color: colors.textPrimary }]} numberOfLines={1}>
                Governance
              </Text>
              <Text style={[styles.gridSub, { color: colors.textMuted }]} numberOfLines={1}>
                Academic Rules
              </Text>
            </GlassActionTile>
          </View>
        </View>

        <GlassSectionHeader
          title="Academic Governance Feed"
          actionLabel="All Logs"
          onActionPress={() => navigation.navigate('Assignments')}
          style={{ marginTop: 22 }}
        />

        {systemAlerts.length === 0 ? (
          <EmptyStateCard
            icon="notifications-off-outline"
            title="No Governance Notices"
            message="Institutional CoE locks and statutory notifications will appear here."
          />
        ) : (
          <View style={styles.alertsList}>
            {systemAlerts.map((alert) => (
              <GlassListCard
                key={alert.id}
                borderRadius={22}
                padding={16}
                onPress={() => navigation.navigate('Assignments')}
              >
                <View style={styles.alertHeader}>
                  <View style={styles.alertLeft}>
                    <MaterialIcons
                      name={alert.level === 'warning' ? 'lock' : 'check-circle'}
                      size={16}
                      color={alert.level === 'warning' ? colors.amber : colors.emerald}
                    />
                    <Text style={[styles.alertTitle, { color: colors.textPrimary }]}>
                      {alert.title}
                    </Text>
                  </View>
                  <Text style={[styles.alertTime, { color: colors.textMuted }]}>{alert.time}</Text>
                </View>
                <Text style={[styles.alertSub, { color: colors.textSecondary }]}>
                  {alert.subtitle}
                </Text>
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
  healthCard: { marginBottom: 20 },
  healthTop: { flexDirection: 'row', justifyContent: 'space-between' },
  badgeLive: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 3.5, borderRadius: 9999, alignSelf: 'flex-start', marginBottom: 8, gap: 5 },
  greenDot: { width: 6, height: 6, borderRadius: 3 },
  badgeLiveText: { fontSize: 9.5, fontWeight: '800', letterSpacing: 0.5 },
  collegeName: { fontSize: 18, fontWeight: '700', letterSpacing: -0.3 },
  schemeText: { fontSize: 12, marginTop: 2 },
  divider: { height: 1, marginVertical: 14 },
  statsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  statCol: { alignItems: 'center', flex: 1, paddingHorizontal: 4 },
  statDivider: { width: 1, height: 28 },
  statNum: { fontSize: 21, fontWeight: '800', letterSpacing: -0.5 },
  statLabel: { fontSize: 10, fontWeight: '600', marginTop: 2, textAlign: 'center' },
  gridStack: { gap: 12 },
  gridRow: { flexDirection: 'row', gap: 12, alignItems: 'stretch' },
  gridCard: { flex: 1 },
  iconBox: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  gridTitle: { fontSize: 13.5, fontWeight: '700' },
  gridSub: { fontSize: 11, marginTop: 2 },
  alertsList: { gap: 12 },
  alertHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  alertLeft: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1, marginRight: 8 },
  alertTitle: { fontSize: 13.5, fontWeight: '700', flex: 1 },
  alertTime: { fontSize: 10.5 },
  alertSub: { fontSize: 12, lineHeight: 17 },
});
