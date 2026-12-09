import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import useRoleAccent from '../../hooks/useRoleAccent';
import { appMapModules } from '../../constants/mockData';
import AppHeader from '../../components/AppHeader';
import GlassCard from '../../components/GlassCard';
import { GlassHeroCard, GlassListCard } from '../../components/CelestialGlass';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import EmptyStateCard from '../../components/EmptyStateCard';
import { triggerHaptic } from '../../utils/haptics';

export default function AppMapHubScreen({ navigation }) {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent();
  const { role, setActiveModal, showToast, logout } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredCategories = appMapModules
    .map((cat) => ({
      ...cat,
      modules: cat.modules.filter((m) => {
        const matchesFilter = activeFilter === 'all' || m.persona === activeFilter;
        const matchesSearch =
          m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.route.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
      }),
    }))
    .filter((cat) => cat.modules.length > 0);

  const navigateToModule = (mod) => {
    if (mod.route === 'Splash' || mod.route === 'Login') {
      logout();
      return;
    }

    const modRole = mod.role || (mod.persona === 'student' ? 'student' : 'faculty_teacher');
    if (modRole !== role) {
      showToast(`Restricted: Sign out to switch to ${modRole.replace('_', ' ')} workspace`);
      return;
    }

    if (mod.route === 'Timetable') {
      navigation.navigate('Timetable');
      return;
    }
    if (mod.route === 'ImprovementSuggestions') {
      navigation.navigate('ImprovementSuggestions');
      return;
    }
    if (mod.targetTab === 'LiveAttendance') {
      navigation.navigate('LiveAttendanceTerminal');
      return;
    }

    if (role === 'student') {
      navigation.navigate('StudentPortal', { screen: mod.targetTab || 'Home' });
    } else if (role === 'faculty_teacher') {
      navigation.navigate('TeacherPortal', { screen: mod.targetTab || 'Home' });
    } else if (role === 'class_tutor') {
      navigation.navigate('TutorPortal', { screen: mod.targetTab || 'Home' });
    } else if (role === 'mentor') {
      navigation.navigate('MentorPortal', { screen: mod.targetTab || 'Home' });
    } else if (role === 'admin') {
      navigation.navigate('AdminPortal', { screen: mod.targetTab || 'Overview' });
    }

    if (mod.action === 'openExportModal') {
      setTimeout(() => setActiveModal('coeExport'), 300);
    }
    showToast(`Navigated to ${mod.title}`);
  };

  return (
    <View style={styles.container}>
      <AppHeader title="App Map Hub" showBack={true} navigation={navigation} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <GlassHeroCard borderRadius={24} padding={18} style={styles.heroCard}>
          <View style={styles.heroRow}>
            <View style={[styles.heroIconWrap, { backgroundColor: colors.successBg }]}>
              <MaterialIcons name="account-tree" size={24} color={colors.emerald} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.badgeRow}>
                <Text style={[styles.heroBadge, { color: colors.emerald }]}>
                  LUMOS PORTAL SYNCHRONIZED
                </Text>
                <View style={[styles.liveApiBadge, { backgroundColor: colors.successBg }]}>
                  <Text style={[styles.liveApiText, { color: colors.emerald }]}>Live API 24ms</Text>
                </View>
              </View>
              <Text style={[styles.heroTitle, { color: colors.textPrimary }]}>
                Architecture & Flow Navigator
              </Text>
              <Text style={[styles.heroDesc, { color: colors.textSecondary }]}>
                Browse Student Portal & Faculty modules.
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.statsGrid,
              { backgroundColor: colors.surfaceSecondary, borderColor: colors.glassBorderSubtle },
            ]}
          >
            <View style={styles.statCol}>
              <Text style={[styles.statVal, { color: colors.textPrimary }]}>8</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>SCREENS</Text>
            </View>
            <View style={styles.statCol}>
              <Text style={[styles.statVal, { color: colors.textPrimary }]}>5</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>ROLES</Text>
            </View>
            <View style={styles.statCol}>
              <Text style={[styles.statVal, { color: colors.emerald }]}>LIVE</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>SYNCED</Text>
            </View>
            <View style={styles.statCol}>
              <Text style={[styles.statVal, { color: colors.accentGold }]}>2024–26</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>TERM</Text>
            </View>
          </View>
        </GlassHeroCard>

        <GlassCard borderRadius={18} padding={0} style={styles.searchCard}>
          <View style={styles.searchBox}>
            <MaterialIcons name="search" size={20} color={colors.textMuted} />
            <TextInput
              placeholder="Search screens, routes, or keywords..."
              placeholderTextColor={colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={[styles.searchInput, { color: colors.textPrimary }]}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <MaterialIcons name="cancel" size={18} color={colors.textMuted} />
              </TouchableOpacity>
            )}
          </View>
        </GlassCard>

        <View style={styles.filterRow}>
          {[
            { id: 'all', label: 'All Flows (8)' },
            { id: 'student', label: 'Student (4)' },
            { id: 'faculty', label: 'Faculty (4)' },
          ].map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <TouchableOpacity
                key={f.id}
                accessibilityRole="button"
                accessibilityState={{ selected: isActive }}
                style={[
                  styles.filterBtn,
                  {
                    backgroundColor: isActive ? roleAccent.color : colors.glassSurface,
                    borderColor: isActive ? roleAccent.color : colors.cardBorder,
                  },
                ]}
                onPress={() => {
                  triggerHaptic('selection');
                  setActiveFilter(f.id);
                }}
              >
                <Text
                  style={[
                    styles.filterBtnText,
                    { color: isActive ? '#FFFFFF' : colors.textSecondary },
                  ]}
                >
                  {f.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {filteredCategories.length === 0 ? (
          <EmptyStateCard
            icon="compass-outline"
            title="No Matching Modules"
            message="No route or module in Lumos matched your search query."
            actionLabel="Show All Modules"
            onAction={() => {
              setSearchQuery('');
              setActiveFilter('all');
            }}
          />
        ) : (
          filteredCategories.map((cat, idx) => (
            <View key={idx} style={styles.categorySection}>
              <GlassSectionHeader title={cat.category} />
              <View style={styles.moduleStack}>
                {cat.modules.map((m) => (
                  <GlassListCard
                    key={m.id}
                    borderRadius={20}
                    padding={15}
                    onPress={() => {
                      triggerHaptic('selection');
                      navigateToModule(m);
                    }}
                  >
                    <View style={styles.moduleRow}>
                      <View style={{ flex: 1 }}>
                        <View style={styles.moduleHeaderRow}>
                          <Text style={[styles.moduleTitle, { color: colors.textPrimary }]}>
                            {m.title}
                          </Text>
                          <Text style={[styles.moduleRoute, { color: roleAccent.color }]}>
                            /{m.route}
                          </Text>
                        </View>
                        <Text style={[styles.moduleDesc, { color: colors.textSecondary }]}>
                          {m.desc}
                        </Text>
                        <View style={styles.tagWrap}>
                          {m.tags.map((tag, tIdx) => (
                            <View
                              key={tIdx}
                              style={[styles.tagBadge, { backgroundColor: colors.surfaceSubtle }]}
                            >
                              <Text style={[styles.tagText, { color: colors.textSecondary }]}>
                                {tag}
                              </Text>
                            </View>
                          ))}
                        </View>
                      </View>
                      <MaterialIcons
                        name="arrow-forward-ios"
                        size={14}
                        color={colors.textMuted}
                        style={{ marginLeft: 8 }}
                      />
                    </View>
                  </GlassListCard>
                ))}
              </View>
            </View>
          ))
        )}

        <GlassCard borderRadius={22} padding={16} style={styles.utilCard}>
          <Text style={[styles.utilTitle, { color: colors.textPrimary }]}>
            System Utilities & Documentation
          </Text>
          <View style={styles.utilGrid}>
            <TouchableOpacity
              style={[
                styles.utilTile,
                { backgroundColor: colors.surfaceSecondary, borderColor: colors.glassBorderSubtle },
              ]}
              onPress={() => showToast('Academic Regulations 2024-26 PDF Verified')}
            >
              <MaterialIcons name="menu-book" size={18} color={colors.emerald} />
              <Text style={[styles.utilTileText, { color: colors.textPrimary }]}>
                Academic Regulations
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.utilTile,
                { backgroundColor: colors.surfaceSecondary, borderColor: colors.glassBorderSubtle },
              ]}
              onPress={() => showToast('CoE Audit Spec (4.2 MB) loaded')}
            >
              <MaterialIcons name="file-download" size={18} color={colors.accentGold} />
              <Text style={[styles.utilTileText, { color: colors.textPrimary }]}>CoE Audit Spec</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.utilTile,
                { backgroundColor: colors.surfaceSecondary, borderColor: colors.glassBorderSubtle },
              ]}
              onPress={() => showToast('Academic data synced')}
            >
              <MaterialIcons name="sync" size={18} color={colors.accentBlue} />
              <Text style={[styles.utilTileText, { color: colors.textPrimary }]}>Cloud DB Sync</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.utilTile,
                { backgroundColor: colors.surfaceSecondary, borderColor: colors.glassBorderSubtle },
              ]}
              onPress={() => showToast('Biometric sign-in active')}
            >
              <MaterialIcons name="fingerprint" size={18} color={colors.emerald} />
              <Text style={[styles.utilTileText, { color: colors.textPrimary }]}>Pass Keys</Text>
            </TouchableOpacity>
          </View>
        </GlassCard>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 60, gap: 16 },
  heroCard: {},
  heroRow: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  heroIconWrap: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  badgeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 },
  heroBadge: { fontSize: 9.5, fontWeight: '800', letterSpacing: 0.6 },
  liveApiBadge: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 9999 },
  liveApiText: { fontSize: 9.5, fontWeight: '700' },
  heroTitle: { fontSize: 16, fontWeight: '700' },
  heroDesc: { fontSize: 12, marginTop: 2, lineHeight: 16 },
  statsGrid: { flexDirection: 'row', borderRadius: 16, borderWidth: 1, paddingVertical: 10 },
  statCol: { flex: 1, alignItems: 'center' },
  statVal: { fontSize: 16, fontWeight: '800' },
  statLabel: { fontSize: 9.5, fontWeight: '700', marginTop: 2 },
  searchCard: {},
  searchBox: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, height: 46, gap: 8 },
  searchInput: { flex: 1, fontSize: 13 },
  filterRow: { flexDirection: 'row', gap: 8 },
  filterBtn: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 9999, borderWidth: 1 },
  filterBtnText: { fontSize: 11.5, fontWeight: '700' },
  categorySection: { gap: 4 },
  moduleStack: { gap: 10 },
  moduleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  moduleHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  moduleTitle: { fontSize: 14.5, fontWeight: '700' },
  moduleRoute: { fontSize: 11, fontFamily: 'monospace', fontWeight: '600' },
  moduleDesc: { fontSize: 12, marginTop: 3, lineHeight: 16 },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 8 },
  tagBadge: { paddingHorizontal: 8, paddingVertical: 2.5, borderRadius: 9999 },
  tagText: { fontSize: 10, fontWeight: '600' },
  utilCard: {},
  utilTitle: { fontSize: 14, fontWeight: '700', marginBottom: 12 },
  utilGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  utilTile: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 11, paddingVertical: 10, borderRadius: 12, borderWidth: 1, gap: 6, flexBasis: '48%' },
  utilTileText: { fontSize: 11.5, fontWeight: '600' },
});
