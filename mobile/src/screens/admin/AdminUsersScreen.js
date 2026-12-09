import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Pressable } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import useRoleAccent from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import GlassCard from '../../components/GlassCard';
import { GlassListCard } from '../../components/CelestialGlass';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import EmptyStateCard from '../../components/EmptyStateCard';
import { triggerHaptic } from '../../utils/haptics';

export default function AdminUsersScreen() {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('admin');
  const { showToast } = useApp();

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const users = [
    {
      id: 'u-1',
      name: 'Ashwin Varma',
      identifier: 'RCSS-23-408',
      role: 'Student',
      department: 'Dept of CSE',
      cohort: 'B.Tech S6-A',
      status: 'Active',
    },
    {
      id: 'u-2',
      name: 'Prof. Antony Varghese',
      identifier: 'FAC-CS-082',
      role: 'Subject Teacher',
      department: 'Dept of CSE',
      cohort: 'Distributed Systems',
      status: 'Active',
    },
    {
      id: 'u-3',
      name: 'Dr. Sunitha Nair',
      identifier: 'FAC-CS-045',
      role: 'Class Tutor',
      department: 'Dept of CSE',
      cohort: 'S6 CSE Proctor',
      status: 'Active',
    },
    {
      id: 'u-4',
      name: 'Dr. Abraham Kuruvilla',
      identifier: 'FAC-CS-104',
      role: 'Mentor',
      department: 'Dept of Computer Applications',
      cohort: '18 Mentees',
      status: 'Active',
    },
    {
      id: 'u-5',
      name: 'Devika Menon',
      identifier: 'RCSS-23-412',
      role: 'Student',
      department: 'Dept of CSE',
      cohort: 'B.Tech S6-A',
      status: 'Active',
    },
    {
      id: 'u-6',
      name: 'Registrar Academic',
      identifier: 'ADM-RO-001',
      role: 'Administrator',
      department: 'Autonomous Secretariat',
      cohort: 'System Governance',
      status: 'Active',
    },
  ];

  const filtered = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.identifier.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase());
    if (roleFilter === 'student') return matchesSearch && u.role === 'Student';
    if (roleFilter === 'faculty')
      return (
        matchesSearch &&
        (u.role === 'Subject Teacher' || u.role === 'Class Tutor' || u.role === 'Mentor')
      );
    if (roleFilter === 'admin') return matchesSearch && u.role === 'Administrator';
    return matchesSearch;
  });

  return (
    <View style={styles.container}>
      <AppHeader title="Institutional Directory" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <GlassSectionHeader
          title="Accounts & Role Mappings"
          subtitle={`${filtered.length} Verified Identities`}
        />

        <GlassCard borderRadius={18} padding={0} style={styles.searchCard}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color={colors.textMuted} />
            <TextInput
              style={[styles.searchInput, { color: colors.textPrimary }]}
              placeholder="Search by name, ID or role..."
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
            { id: 'all', label: 'All Users' },
            { id: 'student', label: 'Students' },
            { id: 'faculty', label: 'Faculty' },
            { id: 'admin', label: 'Admins' },
          ].map((c) => {
            const isSel = roleFilter === c.id;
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
                  setRoleFilter(c.id);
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
            title="No Matching Accounts"
            message="No institutional account matches the active search query or role filter."
            actionLabel="Show All Users"
            onAction={() => {
              setSearch('');
              setRoleFilter('all');
            }}
          />
        ) : (
          <View style={styles.list}>
            {filtered.map((user) => {
              const badgeBg =
                user.role === 'Student'
                  ? colors.accentMuted
                  : user.role === 'Administrator'
                  ? roleAccent.soft
                  : colors.successBg;
              const badgeColor =
                user.role === 'Student'
                  ? colors.accentBlue
                  : user.role === 'Administrator'
                  ? roleAccent.color
                  : colors.emerald;

              return (
                <GlassListCard key={user.id} borderRadius={24} padding={16}>
                  <View style={styles.cardTop}>
                    <View
                      style={[
                        styles.avatarCircle,
                        { backgroundColor: roleAccent.soft, borderColor: roleAccent.border },
                      ]}
                    >
                      <Text style={[styles.avatarInitials, { color: roleAccent.color }]}>
                        {user.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .slice(0, 2)}
                      </Text>
                    </View>
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <Text style={[styles.userName, { color: colors.textPrimary }]}>{user.name}</Text>
                      <Text style={[styles.userId, { color: colors.textMuted }]}>
                        {user.identifier} • {user.department}
                      </Text>
                    </View>
                    <View style={[styles.roleBadge, { backgroundColor: badgeBg }]}>
                      <Text style={[styles.roleBadgeText, { color: badgeColor }]}>{user.role}</Text>
                    </View>
                  </View>

                  <View style={[styles.divider, { backgroundColor: colors.glassBorderSubtle }]} />

                  <View style={styles.cardBottom}>
                    <Text style={[styles.cohortText, { color: colors.textSecondary }]}>
                      Assignment: {user.cohort}
                    </Text>

                    <View style={styles.actionButtons}>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Reset passkey for ${user.name}`}
                        style={({ pressed }) => [
                          styles.smallBtn,
                          {
                            backgroundColor: colors.surfaceSubtle,
                            borderColor: colors.glassBorderSubtle,
                            opacity: pressed ? 0.8 : 1,
                          },
                        ]}
                        onPress={() => {
                          triggerHaptic('selection');
                          showToast(`Reset passkey invite emailed to ${user.name}`);
                        }}
                      >
                        <MaterialIcons name="lock-reset" size={14} color={colors.textPrimary} />
                        <Text style={[styles.smallBtnText, { color: colors.textPrimary }]}>
                          Reset Passkey
                        </Text>
                      </Pressable>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Audit permissions for ${user.name}`}
                        style={({ pressed }) => [
                          styles.smallBtn,
                          {
                            backgroundColor: roleAccent.soft,
                            borderColor: roleAccent.border,
                            opacity: pressed ? 0.8 : 1,
                          },
                        ]}
                        onPress={() => {
                          triggerHaptic('selection');
                          showToast(`Permissions audit opened for ${user.name}`);
                        }}
                      >
                        <Ionicons name="shield-checkmark-outline" size={14} color={roleAccent.color} />
                        <Text style={[styles.smallBtnText, { color: roleAccent.color }]}>
                          Permissions
                        </Text>
                      </Pressable>
                    </View>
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
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: { fontWeight: '800', fontSize: 13 },
  userName: { fontSize: 14.5, fontWeight: '700' },
  userId: { fontSize: 11, marginTop: 2 },
  roleBadge: { paddingHorizontal: 9, paddingVertical: 3.5, borderRadius: 9999 },
  roleBadgeText: { fontSize: 10, fontWeight: '700' },
  divider: { height: 1, marginVertical: 12 },
  cardBottom: { gap: 10 },
  cohortText: { fontSize: 12, fontWeight: '500' },
  actionButtons: { flexDirection: 'row', gap: 8 },
  smallBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    borderRadius: 9999,
    borderWidth: 1,
    gap: 5,
  },
  smallBtnText: { fontSize: 11.5, fontWeight: '600' },
});
