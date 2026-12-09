import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import useRoleAccent from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import { GlassHeroCard, GlassListCard } from '../../components/CelestialGlass';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import EmptyStateCard from '../../components/EmptyStateCard';
import { triggerHaptic } from '../../utils/haptics';

export default function TutorMonitoringScreen() {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('class_tutor');
  const { dutyLeaves, showToast } = useApp();

  return (
    <View style={styles.container}>
      <AppHeader title="Cohort Monitoring" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <GlassHeroCard borderRadius={22} style={styles.infoBanner}>
          <View style={styles.bannerRow}>
            <View style={[styles.bannerIconWrap, { backgroundColor: roleAccent.soft }]}>
              <Ionicons name="shield-checkmark" size={20} color={roleAccent.color} />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={[styles.infoTitle, { color: colors.textPrimary }]}>
                Attendance Regulations
              </Text>
              <Text style={[styles.infoSub, { color: colors.textSecondary }]}>
                Minimum 75% required for ESE eligibility. Up to 10% condonable with Medical or Institutional Duty Leave certificates.
              </Text>
            </View>
          </View>
        </GlassHeroCard>

        <GlassSectionHeader
          title="Duty Leave Approval Queue"
          subtitle={`${dutyLeaves.length} Records`}
        />

        {dutyLeaves.length === 0 ? (
          <EmptyStateCard
            icon="document-text-outline"
            title="Queue Cleared"
            message="All Duty Leave and condonation certificates for your cohort have been processed."
          />
        ) : (
          <View style={styles.dlList}>
            {dutyLeaves.map((dl) => (
              <GlassListCard key={dl.id} borderRadius={22} padding={16}>
                <View style={styles.dlHeader}>
                  <View style={{ flex: 1, paddingRight: 8 }}>
                    <Text style={[styles.dlEvent, { color: colors.textPrimary }]}>{dl.event}</Text>
                    <Text style={[styles.dlDate, { color: colors.textMuted }]}>{dl.date}</Text>
                  </View>
                  <View
                    style={[
                      styles.statusPill,
                      {
                        backgroundColor:
                          dl.status === 'Approved' ? colors.successBg : roleAccent.soft,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        { color: dl.status === 'Approved' ? colors.emerald : roleAccent.color },
                      ]}
                    >
                      {dl.status}
                    </Text>
                  </View>
                </View>

                <View style={[styles.dlFooter, { borderTopColor: colors.glassBorderSubtle }]}>
                  <Text style={[styles.dlClasses, { color: colors.emerald }]}>
                    +{dl.classes} classes compensation
                  </Text>

                  {dl.status !== 'Approved' && (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Approve duty leave for ${dl.event}`}
                      style={({ pressed }) => [
                        styles.approveBtn,
                        {
                          backgroundColor: roleAccent.color,
                          opacity: pressed ? 0.85 : 1,
                        },
                      ]}
                      onPress={() => {
                        triggerHaptic('success');
                        showToast(`Duty Leave approved for ${dl.event}`);
                      }}
                    >
                      <Text style={[styles.approveBtnText, { color: '#FFFFFF' }]}>
                        Approve & Sign
                      </Text>
                    </Pressable>
                  )}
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
  infoBanner: { marginBottom: 20 },
  bannerRow: { flexDirection: 'row', alignItems: 'center' },
  bannerIconWrap: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  infoTitle: { fontSize: 14, fontWeight: '700' },
  infoSub: { fontSize: 11.5, marginTop: 2, lineHeight: 16 },
  dlList: { gap: 12 },
  dlHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  dlEvent: { fontSize: 14, fontWeight: '700' },
  dlDate: { fontSize: 11.5, marginTop: 2 },
  statusPill: { paddingHorizontal: 10, paddingVertical: 3.5, borderRadius: 9999 },
  statusText: { fontSize: 10.5, fontWeight: '800' },
  dlFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTopWidth: 1 },
  dlClasses: { fontSize: 12, fontWeight: '700' },
  approveBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 9999 },
  approveBtnText: { fontSize: 11, fontWeight: '800' },
});
