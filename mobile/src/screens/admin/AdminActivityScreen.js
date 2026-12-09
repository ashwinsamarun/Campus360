import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import useRoleAccent from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import { GlassListCard } from '../../components/CelestialGlass';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import EmptyStateCard from '../../components/EmptyStateCard';
import CustomButton from '../../components/CustomButton';
import { triggerHaptic } from '../../utils/haptics';

export default function AdminActivityScreen() {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('admin');
  const { showToast } = useApp();

  const [filter, setFilter] = useState('all');

  const logs = [
    {
      id: 'l-1',
      action: 'CIA 1 Internal Marks Entry Locked',
      user: 'Office of Controller of Examinations',
      detail: 'Window closed for S6 B.Tech CSE; 44 scholar marksheets sealed',
      timestamp: '10 mins ago',
      type: 'coe',
    },
    {
      id: 'l-2',
      action: 'Statutory Attendance Quorum Transmitted',
      user: 'Prof. Antony Varghese (FAC-CS-082)',
      detail: 'CS601 Distributed Systems attendance ledger sealed for 26 Nov session',
      timestamp: '42 mins ago',
      type: 'attendance',
    },
    {
      id: 'l-3',
      action: 'Biometric Passkey Registered',
      user: 'Ashwin Varma (RCSS-23-408)',
      detail: 'Hardware biometric credential paired with Android KeyStore',
      timestamp: '2 hours ago',
      type: 'security',
    },
    {
      id: 'l-4',
      action: 'Duty Leave Approved (DL-891)',
      user: 'Dr. Abraham Kuruvilla',
      detail: '4 duty classes credited for IEEE Student Conference 2026',
      timestamp: '4 hours ago',
      type: 'approval',
    },
    {
      id: 'l-5',
      action: 'Remedial Intervention Plan Dispatched',
      user: 'Dr. Sunitha Nair (Class Tutor)',
      detail: 'Devika Menon (RCSS-23-412) allocated to Compensatory Saturday Lab',
      timestamp: 'Yesterday, 04:30 PM',
      type: 'remedial',
    },
  ];

  const filteredLogs = logs.filter((l) => {
    if (filter === 'all') return true;
    return l.type === filter;
  });

  return (
    <View style={styles.container}>
      <AppHeader title="Institutional Audit Trail" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <GlassSectionHeader
          title="Immutable Activity Log"
          subtitle={`${filteredLogs.length} Governance Events`}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
          style={{ marginBottom: 16 }}
        >
          {[
            { id: 'all', label: 'All Events' },
            { id: 'coe', label: 'CoE Locks' },
            { id: 'attendance', label: 'Attendance Quorum' },
            { id: 'security', label: 'Security & Auth' },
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
        </ScrollView>

        {filteredLogs.length === 0 ? (
          <EmptyStateCard
            icon="receipt-outline"
            title="No Audit Events"
            message="No governance activity entries match the active log filter."
            actionLabel="Show All Events"
            onAction={() => setFilter('all')}
          />
        ) : (
          <View style={styles.list}>
            {filteredLogs.map((log) => {
              const iconColor =
                log.type === 'coe'
                  ? roleAccent.color
                  : log.type === 'security'
                  ? colors.accentBlue
                  : colors.emerald;
              const iconBg =
                log.type === 'coe'
                  ? roleAccent.soft
                  : log.type === 'security'
                  ? colors.accentMuted
                  : colors.successBg;

              return (
                <GlassListCard key={log.id} borderRadius={22} padding={16}>
                  <View style={styles.logHeader}>
                    <View style={[styles.iconCircle, { backgroundColor: iconBg }]}>
                      <MaterialIcons
                        name={
                          log.type === 'coe'
                            ? 'lock'
                            : log.type === 'attendance'
                            ? 'checklist'
                            : log.type === 'security'
                            ? 'fingerprint'
                            : 'verified'
                        }
                        size={18}
                        color={iconColor}
                      />
                    </View>
                    <View style={{ flex: 1, marginLeft: 10 }}>
                      <Text style={[styles.logAction, { color: colors.textPrimary }]}>
                        {log.action}
                      </Text>
                      <Text style={[styles.logUser, { color: colors.textMuted }]}>{log.user}</Text>
                    </View>
                    <Text style={[styles.logTime, { color: colors.textMuted }]}>{log.timestamp}</Text>
                  </View>

                  <View style={[styles.divider, { backgroundColor: colors.glassBorderSubtle }]} />

                  <Text style={[styles.logDetail, { color: colors.textSecondary }]}>
                    {log.detail}
                  </Text>
                </GlassListCard>
              );
            })}
          </View>
        )}

        <CustomButton
          title="Export Signed Governance Ledger"
          variant="secondary"
          icon={<MaterialIcons name="file-download" size={18} color={colors.textPrimary} />}
          onPress={() => showToast('Audit trail exported as cryptographically signed CSV')}
          style={{ marginTop: 18 }}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 115 },
  chipsRow: { flexDirection: 'row', gap: 8, paddingVertical: 2 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 9999, borderWidth: 1 },
  chipText: { fontSize: 11.5, fontWeight: '700' },
  list: { gap: 12 },
  logHeader: { flexDirection: 'row', alignItems: 'center' },
  iconCircle: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  logAction: { fontSize: 13.5, fontWeight: '700' },
  logUser: { fontSize: 11, marginTop: 1 },
  logTime: { fontSize: 10.5 },
  divider: { height: 1, marginVertical: 10 },
  logDetail: { fontSize: 12, lineHeight: 17 },
});
