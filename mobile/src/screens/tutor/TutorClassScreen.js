import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Pressable, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import useRoleAccent from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import GlassCard from '../../components/GlassCard';
import { GlassListCard } from '../../components/CelestialGlass';
import GlassProgressBar from '../../components/GlassProgressBar';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import GlassBottomSheet from '../../components/GlassBottomSheet';
import EmptyStateCard from '../../components/EmptyStateCard';
import CustomButton from '../../components/CustomButton';
import { triggerHaptic } from '../../utils/haptics';

export default function TutorClassScreen() {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('class_tutor');
  const { facultyRoster, showToast } = useApp();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selectedScholar, setSelectedScholar] = useState(null);

  const filtered = facultyRoster.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(search.toLowerCase());
    if (!matchesSearch) return false;
    if (filter === 'Shortage') return s.attendance < 75;
    if (filter === 'Safe') return s.attendance >= 85;
    return true;
  });

  return (
    <View style={styles.container}>
      <AppHeader title="Class Directory" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <GlassSectionHeader
          title="S6 CSE-A • Registered Cohort"
          subtitle={`${filtered.length} of 44 Scholars displayed`}
        />

        <GlassCard borderRadius={18} padding={0} style={styles.searchCard}>
          <View style={styles.searchBox}>
            <Ionicons name="search" size={18} color={colors.textMuted} />
            <TextInput
              placeholder="Search student or roll number..."
              placeholderTextColor={colors.textMuted}
              value={search}
              onChangeText={setSearch}
              style={[styles.input, { color: colors.textPrimary }]}
            />
          </View>
        </GlassCard>

        <View style={styles.pillsRow}>
          {['All', 'Shortage', 'Safe'].map((p) => {
            const isSel = filter === p;
            return (
              <Pressable
                key={p}
                accessibilityRole="button"
                accessibilityState={{ selected: isSel }}
                style={[
                  styles.pill,
                  {
                    backgroundColor: isSel ? roleAccent.color : colors.glassSurface,
                    borderColor: isSel ? roleAccent.color : colors.cardBorder,
                  },
                ]}
                onPress={() => {
                  triggerHaptic('selection');
                  setFilter(p);
                }}
              >
                <Text
                  style={[
                    styles.pillText,
                    { color: isSel ? '#FFFFFF' : colors.textPrimary },
                  ]}
                >
                  {p}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {filtered.length === 0 ? (
          <EmptyStateCard
            icon="people-outline"
            title="No Scholars Found"
            message="No scholar in this class cohort matches your active search or filter."
            actionLabel="Show All Scholars"
            onAction={() => {
              setSearch('');
              setFilter('All');
            }}
          />
        ) : (
          <View style={styles.list}>
            {filtered.map((s) => {
              const isCritical = s.attendance < 75;
              return (
                <GlassListCard
                  key={s.id}
                  borderRadius={22}
                  padding={15}
                  style={isCritical ? { borderColor: colors.dangerBorder } : undefined}
                  onPress={() => {
                    triggerHaptic('selection');
                    setSelectedScholar(s);
                  }}
                >
                  <View style={styles.studentRow}>
                    <Image source={s.avatar} style={styles.avatar} />
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <View style={styles.nameRow}>
                        <Text style={[styles.name, { color: colors.textPrimary }]}>{s.name}</Text>
                        <View
                          style={[
                            styles.badge,
                            { backgroundColor: isCritical ? colors.dangerBg : colors.successBg },
                          ]}
                        >
                          <Text
                            style={[
                              styles.badgeText,
                              { color: isCritical ? colors.danger : colors.emerald },
                            ]}
                          >
                            {s.attendance}% Quorum
                          </Text>
                        </View>
                      </View>
                      <Text style={[styles.roll, { color: colors.textMuted }]}>
                        Roll: {s.rollNo} • Mentor: Dr. Kuruvilla
                      </Text>
                      <View style={{ marginTop: 8 }}>
                        <GlassProgressBar
                          value={s.attendance}
                          max={100}
                          thresholdPct={75}
                          showValue={false}
                          height={6}
                          color={isCritical ? colors.danger : roleAccent.color}
                        />
                      </View>
                    </View>
                  </View>
                </GlassListCard>
              );
            })}
          </View>
        )}
      </ScrollView>

      <GlassBottomSheet
        visible={Boolean(selectedScholar)}
        onClose={() => setSelectedScholar(null)}
        title={selectedScholar?.name || 'Scholar Profile'}
        subtitle={selectedScholar ? `Roll: ${selectedScholar.rollNo} • Section A` : ''}
      >
        {selectedScholar && (
          <View style={{ gap: 12 }}>
            <GlassProgressBar
              label="Cumulative Semester Quorum"
              value={selectedScholar.attendance}
              max={100}
              suffix="%"
              thresholdPct={75}
              color={selectedScholar.attendance < 75 ? colors.danger : colors.emerald}
            />
            <Text style={{ fontSize: 12.5, lineHeight: 18, color: colors.textSecondary }}>
              Designated Mentor: Dr. Kuruvilla • Today Status:{' '}
              {selectedScholar.currentStatus === 'P'
                ? 'Present'
                : selectedScholar.currentStatus === 'DL'
                ? 'Duty Leave'
                : 'Absent'}
            </Text>
            <CustomButton
              title={
                selectedScholar.attendance < 75
                  ? 'Dispatch Proctorial Notice'
                  : 'Log Wellness Check'
              }
              variant="primary"
              onPress={() => {
                triggerHaptic('success');
                showToast(`Proctor note logged for ${selectedScholar.name}`);
                setSelectedScholar(null);
              }}
            />
          </View>
        )}
      </GlassBottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 115 },
  searchCard: { marginBottom: 12 },
  searchBox: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 11 },
  input: { flex: 1, fontSize: 13, marginLeft: 8 },
  pillsRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  pill: { paddingHorizontal: 15, paddingVertical: 7, borderRadius: 9999, borderWidth: 1 },
  pillText: { fontSize: 11.5, fontWeight: '700' },
  list: { gap: 12 },
  studentRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 46, height: 46, borderRadius: 23 },
  nameRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 14.5, fontWeight: '700' },
  badge: { paddingHorizontal: 9, paddingVertical: 3.5, borderRadius: 9999 },
  badgeText: { fontSize: 10, fontWeight: '800' },
  roll: { fontSize: 11.5, marginTop: 2 },
});
