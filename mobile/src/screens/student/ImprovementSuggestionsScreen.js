import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import useRoleAccent from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import { GlassHeroCard, GlassAlertCard, GlassListCard } from '../../components/CelestialGlass';
import EmptyStateCard from '../../components/EmptyStateCard';
import { triggerHaptic } from '../../utils/haptics';

export default function ImprovementSuggestionsScreen({ navigation }) {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('student');

  const suggestions = [
    {
      id: '1',
      subject: 'CS603E: Advanced Algorithms',
      metric: 'Quorum: 72.2% • Mid-Sem: 34/50',
      advice:
        'Attend next 2 classes to restore safe standing. Focus on amortized analysis and network flow proofs before ESE.',
      priority: 'Urgent',
      priorityColor: '#F87171',
      action: 'Launch Attendance Calculator',
      target: 'Attendance',
    },
    {
      id: '2',
      subject: 'CS604: Compiler Design',
      metric: 'CIA 1: 42/50 • AST Synthesis',
      advice:
        'Excellent lexical parsing. Improve bottom-up shift-reduce conflict resolution for full marks in CIA 2.',
      priority: 'Recommended',
      priorityColor: '#D4AF37',
      action: 'View Course Syllabus',
      target: 'Academics',
    },
    {
      id: '3',
      subject: 'Academic Mentorship',
      metric: 'Next Review: Nov 28 with Dr. Kuruvilla',
      advice:
        'Draft your conference paper abstract on Raft Consensus benchmarking to qualify for Dean honor citation.',
      priority: 'Honor Track',
      priorityColor: '#34D399',
      action: 'Open Mentor Desk',
      target: 'Mentor',
    },
  ];

  const handleAction = (target) => {
    triggerHaptic('selection');
    try {
      if (target === 'Mentor') {
        navigation.navigate('StudentMentor');
        return;
      }
      navigation.navigate('StudentPortal', { screen: target });
    } catch (_e) {
      if (navigation?.navigate) navigation.navigate(target);
    }
  };

  return (
    <View style={styles.container}>
      <AppHeader title="Performance Roadmap" showBack={true} navigation={navigation} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <GlassHeroCard borderRadius={24} style={styles.heroBanner}>
          <View style={styles.heroRow}>
            <View style={[styles.heroIconWrap, { backgroundColor: roleAccent.soft }]}>
              <Ionicons name="sparkles" size={22} color={roleAccent.color} />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={[styles.heroTitle, { color: colors.textPrimary }]}>
                Continuous Improvement Engine
              </Text>
              <Text style={[styles.heroSub, { color: colors.textSecondary }]}>
                Actionable insights based on your CIA matrix, quorum ratio, and faculty observations.
              </Text>
            </View>
          </View>
        </GlassHeroCard>

        {suggestions.length === 0 ? (
          <EmptyStateCard
            icon="sparkles-outline"
            title="All Goals On Track"
            message="No urgent corrective actions detected across your enrolled subjects."
          />
        ) : (
          <View style={styles.list}>
            {suggestions.map((item) => {
              const CardWrap = item.priority === 'Urgent' ? GlassAlertCard : GlassListCard;
              const extraProps = item.priority === 'Urgent' ? { tone: 'danger' } : {};
              return (
                <CardWrap key={item.id} borderRadius={22} style={styles.card} {...extraProps}>
                  <View style={styles.cardTop}>
                    <View style={[styles.priorityPill, { backgroundColor: `${item.priorityColor}20` }]}>
                      <Text style={[styles.priorityText, { color: item.priorityColor }]}>
                        {item.priority}
                      </Text>
                    </View>
                    <Text style={[styles.subjectText, { color: colors.textPrimary }]}>
                      {item.subject}
                    </Text>
                  </View>

                  <Text style={[styles.metricText, { color: colors.textMuted }]}>
                    {item.metric}
                  </Text>

                  <Text style={[styles.adviceText, { color: colors.textSecondary }]}>
                    {item.advice}
                  </Text>

                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={item.action}
                    style={({ pressed }) => [
                      styles.actionBtn,
                      {
                        backgroundColor: roleAccent.soft,
                        borderColor: roleAccent.border,
                        opacity: pressed ? 0.8 : 1,
                      },
                    ]}
                    onPress={() => handleAction(item.target)}
                  >
                    <Text style={[styles.actionBtnText, { color: roleAccent.color }]}>
                      {item.action}
                    </Text>
                    <Ionicons name="arrow-forward" size={14} color={roleAccent.color} />
                  </Pressable>
                </CardWrap>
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
  heroBanner: { marginBottom: 18 },
  heroRow: { flexDirection: 'row', alignItems: 'center' },
  heroIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitle: { fontSize: 15, fontWeight: '700' },
  heroSub: { fontSize: 12, fontWeight: '500', marginTop: 2, lineHeight: 17 },
  list: { gap: 14 },
  card: {},
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  priorityPill: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: 9999 },
  priorityText: { fontSize: 10, fontWeight: '800' },
  subjectText: { fontSize: 14, fontWeight: '700', flex: 1 },
  metricText: { fontSize: 11.5, fontWeight: '600', marginBottom: 8 },
  adviceText: { fontSize: 12.5, fontWeight: '400', lineHeight: 18, marginBottom: 14 },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 9999,
    borderWidth: 1,
    gap: 6,
  },
  actionBtnText: { fontSize: 12, fontWeight: '700' },
});
