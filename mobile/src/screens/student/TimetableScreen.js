import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import { useRoleAccent } from '../../hooks/useRoleAccent';
import { triggerHaptic } from '../../utils/haptics';
import AppHeader from '../../components/AppHeader';
import GlassCard from '../../components/GlassCard';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import GlassBottomSheet from '../../components/GlassBottomSheet';
import EmptyStateCard from '../../components/EmptyStateCard';

const DAYS = [
  { key: 'Mon', label: 'Monday' },
  { key: 'Tue', label: 'Tuesday' },
  { key: 'Wed', label: 'Wednesday', isToday: true },
  { key: 'Thu', label: 'Thursday' },
  { key: 'Fri', label: 'Friday' },
];

export default function TimetableScreen({ navigation }) {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('student');
  const { schedule, courses } = useApp();

  const [viewMode, setViewMode] = useState('day'); // 'day' | 'week'
  const [selectedDay, setSelectedDay] = useState('Wed');
  const [selectedSlot, setSelectedSlot] = useState(null);

  // Derive responsive Mon–Fri weekly grid strictly from existing AppContext schedule & courses
  const weeklyMap = useMemo(() => {
    const baseSlots = Array.isArray(schedule) ? schedule : [];
    const coursePool = Array.isArray(courses) ? courses : [];

    const buildDay = (dayKey) => {
      if (dayKey === 'Wed') {
        return [
          ...baseSlots.slice(0, 2),
          {
            slot: 'break',
            code: 'BREAK',
            course: 'Mid-Day Academic Break',
            time: '12:30 PM - 01:45 PM',
            room: 'Campus Commons',
            faculty: 'Recess Period',
            type: 'Break',
            isLive: false,
          },
          ...baseSlots.slice(2),
        ];
      }

      const offsets = { Mon: 0, Tue: 1, Thu: 2, Fri: 3 };
      const shift = offsets[dayKey] || 0;
      const times = [
        '09:30 AM - 10:45 AM',
        '11:00 AM - 12:15 PM',
        '02:00 PM - 03:15 PM',
      ];

      if (coursePool.length === 0) return [];
      const daySlots = [0, 1, 2].map((idx) => {
        const c = coursePool[(idx + shift) % coursePool.length];
        const isLab = (c.code || '').endsWith('L');
        return {
          code: c.code,
          course: c.title || c.name,
          time: times[idx],
          room: isLab ? 'Computing Lab 2' : `Lecture Hall ${201 + ((idx + shift) % 3)}`,
          faculty: c.faculty || 'Assigned Faculty',
          type: isLab ? 'Lab' : 'Lecture',
          isLive: false,
        };
      });

      return [
        daySlots[0],
        daySlots[1],
        {
          code: 'BREAK',
          course: 'Lunch & Mentorship Hour',
          time: '12:15 PM - 02:00 PM',
          room: 'Campus Commons',
          faculty: 'Open Advising',
          type: 'Break',
          isLive: false,
        },
        daySlots[2],
      ];
    };

    return {
      Mon: buildDay('Mon'),
      Tue: buildDay('Tue'),
      Wed: buildDay('Wed'),
      Thu: buildDay('Thu'),
      Fri: buildDay('Fri'),
    };
  }, [schedule, courses]);

  const activeDaySlots = weeklyMap[selectedDay] || [];
  const activeDayMeta = DAYS.find((d) => d.key === selectedDay) || DAYS[2];

  const getTypeColors = (type, isLive) => {
    if (isLive) return { tone: colors.emerald, bg: colors.successBg };
    if (type === 'Lab' || type === 'Practical') {
      return { tone: colors.emerald, bg: colors.successBg };
    }
    if (type === 'Break') {
      return { tone: colors.textMuted, bg: colors.surfaceSubtle };
    }
    return { tone: roleAccent.color, bg: roleAccent.bg };
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Weekly Timetable"
        showBack={Boolean(navigation?.canGoBack && navigation.canGoBack())}
        navigation={navigation}
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Adaptive Day vs Weekly Grid Toggle */}
        <GlassCard borderRadius={9999} padding={5} style={styles.modeDock}>
          <View style={styles.modeRow}>
            {[
              { id: 'day', label: 'Daily View', icon: 'today-outline' },
              { id: 'week', label: 'Weekly Grid', icon: 'grid-outline' },
            ].map((m) => {
              const active = viewMode === m.id;
              return (
                <Pressable
                  key={m.id}
                  onPress={() => {
                    triggerHaptic('selection');
                    setViewMode(m.id);
                  }}
                  style={[
                    styles.modePill,
                    active && { backgroundColor: roleAccent.color },
                  ]}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: active }}
                >
                  <Ionicons
                    name={m.icon}
                    size={15}
                    color={active ? roleAccent.onAccent : colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.modeText,
                      { color: active ? roleAccent.onAccent : colors.textSecondary },
                    ]}
                  >
                    {m.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </GlassCard>

        {viewMode === 'day' ? (
          <>
            {/* Day Switcher Strip */}
            <GlassCard borderRadius={9999} padding={5} style={styles.daysDock}>
              <View style={styles.daysRow}>
                {DAYS.map((d) => {
                  const isSelected = selectedDay === d.key;
                  return (
                    <Pressable
                      key={d.key}
                      style={[
                        styles.dayPill,
                        isSelected && { backgroundColor: roleAccent.color },
                      ]}
                      onPress={() => {
                        triggerHaptic('selection');
                        setSelectedDay(d.key);
                      }}
                      accessibilityRole="button"
                      accessibilityLabel={`${d.label}${d.isToday ? ', today' : ''}`}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          {
                            color: isSelected ? roleAccent.onAccent : colors.textSecondary,
                            fontWeight: isSelected ? '700' : '500',
                          },
                        ]}
                      >
                        {d.key}
                      </Text>
                      {d.isToday && (
                        <View
                          style={[
                            styles.todayDot,
                            {
                              backgroundColor: isSelected
                                ? roleAccent.onAccent
                                : roleAccent.color,
                            },
                          ]}
                        />
                      )}
                    </Pressable>
                  );
                })}
              </View>
            </GlassCard>

            <GlassSectionHeader
              title={`${activeDayMeta.label}${activeDayMeta.isToday ? ' (Today)' : ''}`}
              subtitle={`${activeDaySlots.filter((s) => s.type !== 'Break').length} Academic Sessions`}
            />

            {activeDaySlots.length === 0 ? (
              <EmptyStateCard
                icon="calendar-clear-outline"
                title="No Sessions Scheduled"
                description="There are no academic lectures or lab slots recorded for this day."
                actionLabel="Jump to Today (Wed)"
                onAction={() => setSelectedDay('Wed')}
              />
            ) : (
              <View style={styles.scheduleList}>
                {activeDaySlots.map((slot, idx) => {
                  const timeParts = (slot.time || '').split(' - ');
                  const startTime = timeParts[0] || slot.time || '';
                  const endTime = timeParts[1] || '';
                  const styleMeta = getTypeColors(slot.type, slot.isLive);

                  return (
                    <GlassCard
                      key={`${selectedDay}-${idx}`}
                      variant={slot.isLive ? 'hero' : slot.type === 'Break' ? 'list' : 'info'}
                      borderRadius={22}
                      padding={0}
                      onPress={slot.type === 'Break' ? undefined : () => setSelectedSlot(slot)}
                      style={slot.isLive ? { borderColor: colors.successBorder } : undefined}
                    >
                      {slot.isLive && (
                        <View style={[styles.liveStrip, { backgroundColor: colors.successBg }]}>
                          <View style={[styles.pulseDot, { backgroundColor: colors.emerald }]} />
                          <Text style={[styles.liveText, { color: colors.emerald }]}>
                            CURRENT PERIOD IN PROGRESS
                          </Text>
                        </View>
                      )}

                      <View style={styles.slotBody}>
                        <View style={styles.timeCol}>
                          <Text style={[styles.timeStart, { color: colors.textPrimary }]}>
                            {startTime}
                          </Text>
                          {endTime ? (
                            <Text style={[styles.timeEnd, { color: colors.textMuted }]}>
                              {endTime}
                            </Text>
                          ) : null}
                          <View style={[styles.typeBadge, { backgroundColor: styleMeta.bg }]}>
                            <Text style={[styles.typeBadgeText, { color: styleMeta.tone }]}>
                              {slot.type}
                            </Text>
                          </View>
                        </View>

                        <View style={[styles.divider, { backgroundColor: colors.glassBorderSubtle }]} />

                        <View style={styles.detailsCol}>
                          <Text style={[styles.courseCode, { color: styleMeta.tone }]}>
                            {slot.code}
                          </Text>
                          <Text style={[styles.courseTitle, { color: colors.textPrimary }]}>
                            {slot.course}
                          </Text>
                          <View style={styles.roomRow}>
                            <Ionicons name="location-outline" size={13} color={colors.textMuted} />
                            <Text style={[styles.roomText, { color: colors.textSecondary }]}>
                              {slot.room}
                            </Text>
                            <Text style={[styles.roomText, { color: colors.textMuted, marginLeft: 8 }]}>
                              •
                            </Text>
                            <Text
                              style={[
                                styles.roomText,
                                { color: colors.textSecondary, marginLeft: 8, flex: 1 },
                              ]}
                              numberOfLines={1}
                            >
                              {slot.faculty}
                            </Text>
                          </View>
                        </View>
                      </View>
                    </GlassCard>
                  );
                })}
              </View>
            )}
          </>
        ) : (
          <>
            <GlassSectionHeader
              title="Weekly Grid Overview"
              subtitle="Scroll horizontally across Monday–Friday columns • Tap a slot for details"
            />

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.weekScrollContent}
            >
              {DAYS.map((day) => {
                const slots = weeklyMap[day.key] || [];
                const isSelected = selectedDay === day.key;
                return (
                  <View key={day.key} style={styles.weekColumn}>
                    <Pressable
                      onPress={() => {
                        triggerHaptic('selection');
                        setSelectedDay(day.key);
                        setViewMode('day');
                      }}
                      style={[
                        styles.weekColHeader,
                        {
                          backgroundColor: day.isToday ? roleAccent.bg : colors.glassMedium,
                          borderColor:
                            day.isToday || isSelected
                              ? roleAccent.color
                              : colors.glassBorderSubtle,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.weekColTitle,
                          { color: day.isToday ? roleAccent.color : colors.textPrimary },
                        ]}
                      >
                        {day.label}
                      </Text>
                      {day.isToday ? (
                        <Text style={[styles.weekTodayTag, { color: roleAccent.color }]}>
                          TODAY
                        </Text>
                      ) : null}
                    </Pressable>

                    <View style={styles.weekColSlots}>
                      {slots.map((slot, sIdx) => {
                        const styleMeta = getTypeColors(slot.type, slot.isLive);
                        return (
                          <GlassCard
                            key={`${day.key}-${sIdx}`}
                            variant={slot.isLive ? 'hero' : slot.type === 'Break' ? 'list' : 'info'}
                            borderRadius={16}
                            padding={11}
                            style={[
                              styles.weekSlotCard,
                              slot.isLive && { borderColor: colors.successBorder },
                            ]}
                            onPress={
                              slot.type === 'Break' ? undefined : () => setSelectedSlot(slot)
                            }
                          >
                            <View style={styles.weekSlotTop}>
                              <Text style={[styles.weekSlotCode, { color: styleMeta.tone }]}>
                                {slot.code}
                              </Text>
                              <View style={[styles.weekTypePill, { backgroundColor: styleMeta.bg }]}>
                                <Text style={[styles.weekTypeText, { color: styleMeta.tone }]}>
                                  {slot.type}
                                </Text>
                              </View>
                            </View>
                            <Text
                              style={[styles.weekSlotTitle, { color: colors.textPrimary }]}
                              numberOfLines={2}
                            >
                              {slot.course}
                            </Text>
                            <Text style={[styles.weekSlotTime, { color: colors.textMuted }]} numberOfLines={1}>
                              {slot.time}
                            </Text>
                            <Text style={[styles.weekSlotRoom, { color: colors.textSecondary }]} numberOfLines={1}>
                              {slot.room}
                            </Text>
                          </GlassCard>
                        );
                      })}
                    </View>
                  </View>
                );
              })}
            </ScrollView>
          </>
        )}
      </ScrollView>

      {/* Expandable Bottom Sheet for Session Details */}
      <GlassBottomSheet
        visible={Boolean(selectedSlot)}
        onClose={() => setSelectedSlot(null)}
        title={selectedSlot?.course || 'Session Details'}
        subtitle={selectedSlot ? `${selectedSlot.code} • ${selectedSlot.time}` : ''}
        badgeText={selectedSlot?.isLive ? 'IN SESSION' : selectedSlot?.type}
        badgeColor={selectedSlot?.isLive ? colors.emerald : roleAccent.color}
      >
        {selectedSlot && (
          <View style={styles.sheetInfoBox}>
            <View style={[styles.sheetRow, { borderBottomColor: colors.glassBorderSubtle }]}>
              <Text style={[styles.sheetLabel, { color: colors.textMuted }]}>Venue / Hall</Text>
              <Text style={[styles.sheetVal, { color: colors.textPrimary }]}>{selectedSlot.room}</Text>
            </View>
            <View style={[styles.sheetRow, { borderBottomColor: colors.glassBorderSubtle }]}>
              <Text style={[styles.sheetLabel, { color: colors.textMuted }]}>Instructor</Text>
              <Text style={[styles.sheetVal, { color: colors.textPrimary }]}>{selectedSlot.faculty}</Text>
            </View>
            <View style={styles.sheetRow}>
              <Text style={[styles.sheetLabel, { color: colors.textMuted }]}>Session Format</Text>
              <Text style={[styles.sheetVal, { color: roleAccent.color }]}>{selectedSlot.type}</Text>
            </View>
          </View>
        )}
      </GlassBottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 118 },
  modeDock: { marginBottom: 12 },
  modeRow: { flexDirection: 'row', gap: 6 },
  modePill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 9999,
    gap: 6,
  },
  modeText: { fontSize: 12.5, fontWeight: '700' },
  daysDock: { marginBottom: 18 },
  daysRow: { flexDirection: 'row', gap: 6 },
  dayPill: { flex: 1, paddingVertical: 8, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
  dayText: { fontSize: 12.5 },
  todayDot: { width: 4, height: 4, borderRadius: 2, marginTop: 2 },
  scheduleList: { gap: 12 },
  liveStrip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 6 },
  pulseDot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  liveText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.4 },
  slotBody: { flexDirection: 'row', padding: 16, alignItems: 'center' },
  timeCol: { width: 82, alignItems: 'center', justifyContent: 'center' },
  timeStart: { fontSize: 13, fontWeight: '800' },
  timeEnd: { fontSize: 11, fontWeight: '500', marginTop: 1 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 9999, marginTop: 6 },
  typeBadgeText: { fontSize: 9.5, fontWeight: '800' },
  divider: { width: 1, alignSelf: 'stretch', marginHorizontal: 14 },
  detailsCol: { flex: 1 },
  courseCode: { fontSize: 11, fontWeight: '800', letterSpacing: 0.3 },
  courseTitle: { fontSize: 14.5, fontWeight: '700', marginVertical: 3 },
  roomRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  roomText: { fontSize: 11.5, fontWeight: '500', marginLeft: 4 },
  weekScrollContent: { paddingRight: 12, gap: 12 },
  weekColumn: { width: 176 },
  weekColHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  weekColTitle: { fontSize: 13.5, fontWeight: '700' },
  weekTodayTag: { fontSize: 9.5, fontWeight: '800', letterSpacing: 0.5 },
  weekColSlots: { gap: 10 },
  weekSlotCard: {},
  weekSlotTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 },
  weekSlotCode: { fontSize: 10.5, fontWeight: '800' },
  weekTypePill: { paddingHorizontal: 6, paddingVertical: 1.5, borderRadius: 9999 },
  weekTypeText: { fontSize: 9, fontWeight: '700' },
  weekSlotTitle: { fontSize: 12.5, fontWeight: '700', lineHeight: 16, marginBottom: 4 },
  weekSlotTime: { fontSize: 10.5 },
  weekSlotRoom: { fontSize: 10.5, marginTop: 2 },
  sheetInfoBox: { gap: 4 },
  sheetRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1 },
  sheetLabel: { fontSize: 12.5, fontWeight: '600' },
  sheetVal: { fontSize: 13, fontWeight: '700', flexShrink: 1, textAlign: 'right', marginLeft: 12 },
});
