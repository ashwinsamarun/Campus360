import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import useRoleAccent from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import { GlassHeroCard, GlassListCard } from '../../components/CelestialGlass';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import CustomButton from '../../components/CustomButton';
import EmptyStateCard from '../../components/EmptyStateCard';
import { triggerHaptic } from '../../utils/haptics';

export default function StudentMentorScreen({ navigation }) {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('student');
  const { studentProfile, showToast } = useApp();

  const [selectedSlot, setSelectedSlot] = useState(null);

  const availableSlots = [
    { id: '1', date: 'Tomorrow, 03:30 PM', hall: 'Cabin LH-302' },
    { id: '2', date: 'Friday, 11:00 AM', hall: 'Academic Block 2' },
    { id: '3', date: 'Next Mon, 02:30 PM', hall: 'Cabin LH-302' },
  ];

  const pastReviews = [
    {
      id: 'rev-1',
      date: '14 Oct 2026',
      topic: 'CIA 1 Preparation & Elective Track Allocation',
      notes: 'Strong analytical aptitude in Distributed Systems. Recommended IEEE student paper presentation.',
      actionPoint: 'Submit draft abstract before Nov 15.',
    },
    {
      id: 'rev-2',
      date: '02 Sep 2026',
      topic: 'Odd Semester Coursework Alignment',
      notes: 'Discussed cloud virtualization lab requirements and internship credits.',
      actionPoint: 'Form capstone micro-project group.',
    },
  ];

  return (
    <View style={styles.container}>
      <AppHeader title="Faculty Mentorship" showBack={true} navigation={navigation} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <GlassHeroCard borderRadius={24} style={styles.mentorHeroCard}>
          <View style={styles.heroRow}>
            <Image
              source={studentProfile.mentorPhoto}
              style={[styles.avatar, { borderColor: roleAccent.border }]}
            />
            <View style={{ flex: 1, marginLeft: 14 }}>
              <View style={[styles.badgePill, { backgroundColor: roleAccent.soft }]}>
                <Text style={[styles.badgeText, { color: roleAccent.color }]}>
                  DESIGNATED ACADEMIC MENTOR
                </Text>
              </View>
              <Text style={[styles.mentorName, { color: colors.textPrimary }]}>
                {studentProfile.mentor}
              </Text>
              <Text style={[styles.mentorDept, { color: colors.textSecondary }]}>
                {studentProfile.mentorDept}
              </Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.glassBorderSubtle }]} />

          <View style={styles.metaRow}>
            <View>
              <Text style={[styles.metaLabel, { color: colors.textMuted }]}>NEXT REVIEW</Text>
              <Text style={[styles.metaVal, { color: colors.textPrimary }]}>28 Nov, 03:30 PM</Text>
            </View>
            <View>
              <Text style={[styles.metaLabel, { color: colors.textMuted }]}>OFFICE</Text>
              <Text style={[styles.metaVal, { color: colors.textPrimary }]}>LH-302, PG Block</Text>
            </View>
            <View>
              <Text style={[styles.metaLabel, { color: colors.textMuted }]}>MENTEE STATUS</Text>
              <Text style={[styles.metaVal, { color: colors.emerald }]}>{"Dean's List"}</Text>
            </View>
          </View>
        </GlassHeroCard>

        <GlassSectionHeader title="Schedule Consultation Slot" />

        {availableSlots.length === 0 ? (
          <EmptyStateCard
            icon="calendar-clear-outline"
            title="No Open Slots"
            message="Dr. Kuruvilla has no open office hours this week."
          />
        ) : (
          <View style={styles.slotsList}>
            {availableSlots.map((slot) => {
              const isSelected = selectedSlot === slot.id;
              return (
                <GlassListCard
                  key={slot.id}
                  borderRadius={20}
                  padding={14}
                  style={isSelected && { borderColor: roleAccent.color, backgroundColor: roleAccent.soft }}
                  onPress={() => {
                    triggerHaptic('selection');
                    setSelectedSlot(slot.id);
                  }}
                >
                  <View style={styles.slotRow}>
                    <View
                      style={[
                        styles.slotIconWrap,
                        { backgroundColor: isSelected ? roleAccent.soft : colors.surfaceSubtle },
                      ]}
                    >
                      <Ionicons
                        name="calendar-outline"
                        size={18}
                        color={isSelected ? roleAccent.color : colors.textMuted}
                      />
                    </View>
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <Text style={[styles.slotDate, { color: colors.textPrimary }]}>{slot.date}</Text>
                      <Text style={[styles.slotHall, { color: colors.textMuted }]}>{slot.hall}</Text>
                    </View>
                    <View
                      style={[
                        styles.slotRadio,
                        {
                          borderColor: isSelected
                            ? roleAccent.color
                            : colors.glassBorderSubtle,
                        },
                      ]}
                    >
                      {isSelected && (
                        <View style={[styles.slotRadioInner, { backgroundColor: roleAccent.color }]} />
                      )}
                    </View>
                  </View>
                </GlassListCard>
              );
            })}

            <CustomButton
              title="Confirm Mentoring Appointment"
              variant="primary"
              disabled={!selectedSlot}
              onPress={() => {
                triggerHaptic('success');
                showToast('Appointment confirmed with Dr. Kuruvilla');
              }}
              style={{ marginTop: 6 }}
            />
          </View>
        )}

        <GlassSectionHeader title="Mentoring Log & Advice" style={{ marginTop: 22 }} />

        <View style={styles.reviewList}>
          {pastReviews.map((rev) => (
            <GlassListCard key={rev.id} borderRadius={22} padding={16}>
              <View style={styles.reviewHeader}>
                <Text style={[styles.reviewTopic, { color: colors.textPrimary }]}>{rev.topic}</Text>
                <Text style={[styles.reviewDate, { color: colors.textMuted }]}>{rev.date}</Text>
              </View>
              <Text style={[styles.reviewNotes, { color: colors.textSecondary }]}>{`"${rev.notes}"`}</Text>
              <View
                style={[
                  styles.actionPointBox,
                  { backgroundColor: colors.surfaceSecondary, borderColor: colors.glassBorderSubtle },
                ]}
              >
                <Ionicons name="flag-outline" size={14} color={roleAccent.color} />
                <Text style={[styles.actionPointText, { color: colors.textPrimary }]}>
                  Action Item: {rev.actionPoint}
                </Text>
              </View>
            </GlassListCard>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 115 },
  mentorHeroCard: { marginBottom: 20 },
  heroRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 56, height: 56, borderRadius: 28, borderWidth: 1.5 },
  badgePill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3.5,
    borderRadius: 9999,
    marginBottom: 4,
  },
  badgeText: { fontSize: 9.5, fontWeight: '800', letterSpacing: 0.3 },
  mentorName: { fontSize: 16, fontWeight: '700' },
  mentorDept: { fontSize: 12, fontWeight: '500', marginTop: 1 },
  divider: { height: 1, marginVertical: 14 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between' },
  metaLabel: { fontSize: 9.5, fontWeight: '700', letterSpacing: 0.4 },
  metaVal: { fontSize: 12.5, fontWeight: '700', marginTop: 2 },
  slotsList: { gap: 10 },
  slotRow: { flexDirection: 'row', alignItems: 'center' },
  slotIconWrap: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  slotDate: { fontSize: 13.5, fontWeight: '700' },
  slotHall: { fontSize: 11.5, fontWeight: '500', marginTop: 1 },
  slotRadio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  slotRadioInner: { width: 10, height: 10, borderRadius: 5 },
  reviewList: { gap: 12 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 },
  reviewTopic: { fontSize: 13.5, fontWeight: '700', flex: 1, marginRight: 8 },
  reviewDate: { fontSize: 11, fontWeight: '600' },
  reviewNotes: { fontSize: 12, fontWeight: '400', lineHeight: 17, marginBottom: 10 },
  actionPointBox: { flexDirection: 'row', alignItems: 'center', gap: 6, padding: 10, borderRadius: 14, borderWidth: 1 },
  actionPointText: { fontSize: 11.5, fontWeight: '600', flex: 1 },
});
