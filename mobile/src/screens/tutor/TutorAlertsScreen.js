import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import useRoleAccent from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import { GlassAlertCard } from '../../components/CelestialGlass';
import GlassProgressBar from '../../components/GlassProgressBar';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import EmptyStateCard from '../../components/EmptyStateCard';
import { triggerHaptic } from '../../utils/haptics';

export default function TutorAlertsScreen() {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('class_tutor');
  const { facultyRoster, showToast } = useApp();

  const atRisk = facultyRoster.filter((s) => s.attendance < 75);

  return (
    <View style={styles.container}>
      <AppHeader title="Proctor Radar" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <GlassSectionHeader
          title="Shortage Interventions & Escalations"
          subtitle={`${atRisk.length} Scholars below statutory 75% norm`}
        />

        {atRisk.length === 0 ? (
          <EmptyStateCard
            icon="shield-checkmark-outline"
            title="Zero Statutory Shortages"
            message="All scholars in your cohort currently meet or exceed the 75% CoE attendance norm."
          />
        ) : (
          <View style={styles.list}>
            {atRisk.map((s) => (
              <GlassAlertCard
                key={s.id}
                tone="danger"
                borderRadius={22}
                padding={16}
              >
                <View style={styles.cardTop}>
                  <Image source={s.avatar} style={styles.avatar} />
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={[styles.name, { color: colors.textPrimary }]}>{s.name}</Text>
                    <Text style={[styles.roll, { color: colors.textMuted }]}>Roll: {s.rollNo}</Text>
                    <Text style={[styles.shortage, { color: colors.danger }]}>
                      Current: {s.attendance}% • Needs 2 consecutive periods
                    </Text>
                  </View>
                </View>

                <View style={{ marginBottom: 12 }}>
                  <GlassProgressBar
                    label="Statutory Attendance Progress"
                    value={s.attendance}
                    max={100}
                    suffix="%"
                    thresholdPct={75}
                    color={colors.danger}
                  />
                </View>

                <View style={styles.actionsRow}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Send Parent SMS warning for ${s.name}`}
                    style={({ pressed }) => [
                      styles.btn,
                      { backgroundColor: colors.dangerBg, opacity: pressed ? 0.8 : 1 },
                    ]}
                    onPress={() => {
                      triggerHaptic('selection');
                      showToast(`Official Parent SMS warning queued for ${s.name}`);
                    }}
                  >
                    <Ionicons name="chatbubble-outline" size={13} color={colors.danger} />
                    <Text style={[styles.btnText, { color: colors.danger }]}>Parent Alert</Text>
                  </Pressable>

                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Refer ${s.name} to mentor`}
                    style={({ pressed }) => [
                      styles.btn,
                      { backgroundColor: roleAccent.soft, opacity: pressed ? 0.8 : 1 },
                    ]}
                    onPress={() => {
                      triggerHaptic('selection');
                      showToast(`Escalated to Mentor Dr. Kuruvilla for ${s.name}`);
                    }}
                  >
                    <Ionicons name="arrow-up-circle-outline" size={13} color={roleAccent.color} />
                    <Text style={[styles.btnText, { color: roleAccent.color }]}>Refer Mentor</Text>
                  </Pressable>

                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Allocate remedial clinic for ${s.name}`}
                    style={({ pressed }) => [
                      styles.btn,
                      { backgroundColor: colors.successBg, opacity: pressed ? 0.8 : 1 },
                    ]}
                    onPress={() => {
                      triggerHaptic('success');
                      showToast(`Remedial clinic allocated for ${s.name}`);
                    }}
                  >
                    <Ionicons name="calendar-outline" size={13} color={colors.emerald} />
                    <Text style={[styles.btnText, { color: colors.emerald }]}>Remedial</Text>
                  </Pressable>
                </View>
              </GlassAlertCard>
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
  list: { gap: 12 },
  cardTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  name: { fontSize: 15, fontWeight: '700' },
  roll: { fontSize: 11.5, marginTop: 1 },
  shortage: { fontSize: 11.5, fontWeight: '700', marginTop: 2 },
  actionsRow: { flexDirection: 'row', gap: 8 },
  btn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    borderRadius: 9999,
    gap: 4,
  },
  btnText: { fontSize: 10.5, fontWeight: '800' },
});
