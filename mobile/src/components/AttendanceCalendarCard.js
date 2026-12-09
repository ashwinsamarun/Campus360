import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from './GlassCard';
import { useTheme } from '../theme/ThemeContext';
import { useRoleAccent } from '../hooks/useRoleAccent';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { MOTION_DURATIONS, MOTION_EASING } from '../theme/motion';
import { triggerHaptic } from '../utils/haptics';

const MONTHS = [
  'September 2026',
  'October 2026',
  'November 2026',
];

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/**
 * Interactive Monthly Attendance Calendar.
 * Derives day-level logs transparently from active courses and duty leaves
 * without altering underlying quorum percentages.
 */
export default function AttendanceCalendarCard({ courses = [], dutyLeaves = [] }) {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent();
  const reduceMotion = useReduceMotion();

  const [monthIndex, setMonthIndex] = useState(2); // November 2026 default
  const [selectedDay, setSelectedDay] = useState(18);
  const [detailFade] = useState(() => new Animated.Value(1));
  const [detailSlide] = useState(() => new Animated.Value(0));
  const detailAnimRef = useRef(null);

  useEffect(() => {
    detailAnimRef.current?.stop?.();
    if (reduceMotion) {
      detailFade.setValue(1);
      detailSlide.setValue(0);
      return;
    }
    detailFade.setValue(0.35);
    detailSlide.setValue(4);
    const anim = Animated.parallel([
      Animated.timing(detailFade, {
        toValue: 1,
        duration: MOTION_DURATIONS.quick,
        easing: MOTION_EASING.standard,
        useNativeDriver: true,
      }),
      Animated.timing(detailSlide, {
        toValue: 0,
        duration: MOTION_DURATIONS.quick,
        easing: MOTION_EASING.standard,
        useNativeDriver: true,
      }),
    ]);
    detailAnimRef.current = anim;
    anim.start();
    return () => anim.stop();
  }, [selectedDay, monthIndex, reduceMotion, detailFade, detailSlide]);

  const daysMatrix = useMemo(() => {
    const daysCount = monthIndex === 1 ? 31 : 30;
    const dlDates = new Set(
      dutyLeaves.map((dl) => {
        const num = parseInt((dl.date || '').split(' ')[0], 10);
        return Number.isNaN(num) ? null : num;
      }).filter(Boolean)
    );

    const lowAttendanceCode = courses.find((c) => c.attendance < 75)?.code || 'CS403';
    const items = [];

    for (let day = 1; day <= daysCount; day++) {
      const weekdayIdx = (day + (monthIndex * 2)) % 7;
      const isWeekend = weekdayIdx === 5 || weekdayIdx === 6;

      let status = 'present';
      let note = 'All scheduled lectures marked Present';

      if (isWeekend) {
        status = 'holiday';
        note = 'Weekend / Academic Holiday';
      } else if (dlDates.has(day) && monthIndex === 2) {
        status = 'duty';
        const match = dutyLeaves.find((dl) => parseInt((dl.date || '').split(' ')[0], 10) === day);
        note = `Duty Leave: ${match?.event || 'Sanctioned Event'}`;
      } else if ((day === 6 || day === 14 || day === 21) && monthIndex === 2) {
        status = 'absent';
        note = `${lowAttendanceCode} session marked Absent`;
      } else if ((day === 9 || day === 19) && monthIndex < 2) {
        status = 'absent';
        note = `${lowAttendanceCode} session marked Absent`;
      }

      items.push({ day, status, note });
    }
    return items;
  }, [monthIndex, courses, dutyLeaves]);

  const selectedRecord =
    daysMatrix.find((d) => d.day === selectedDay) || daysMatrix[0];

  const statusColor = (status) => {
    if (status === 'present') return colors.emerald;
    if (status === 'absent') return colors.danger;
    if (status === 'duty') return colors.amber;
    return colors.textMuted;
  };

  const statusLabel = (status) => {
    if (status === 'present') return 'Present';
    if (status === 'absent') return 'Absent';
    if (status === 'duty') return 'Duty Leave';
    return 'Holiday';
  };

  return (
    <GlassCard variant="progress" borderRadius={24} padding={18} style={styles.card}>
      {/* Month Navigator Header */}
      <View style={styles.headerRow}>
        <View>
          <Text style={[styles.title, { color: colors.textPrimary }]}>Attendance Calendar</Text>
          <Text style={[styles.subtitle, { color: colors.textMuted }]}>{MONTHS[monthIndex]}</Text>
        </View>

        <View style={styles.navBtns}>
          <Pressable
            onPress={() => {
              if (monthIndex > 0) {
                triggerHaptic('selection');
                setMonthIndex(monthIndex - 1);
                setSelectedDay(1);
              }
            }}
            disabled={monthIndex === 0}
            style={[
              styles.navBtn,
              {
                backgroundColor: colors.surfaceSubtle,
                borderColor: colors.glassBorderSubtle,
                opacity: monthIndex === 0 ? 0.4 : 1,
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Previous month"
          >
            <Ionicons name="chevron-back" size={16} color={colors.textPrimary} />
          </Pressable>

          <Pressable
            onPress={() => {
              if (monthIndex < MONTHS.length - 1) {
                triggerHaptic('selection');
                setMonthIndex(monthIndex + 1);
                setSelectedDay(1);
              }
            }}
            disabled={monthIndex === MONTHS.length - 1}
            style={[
              styles.navBtn,
              {
                backgroundColor: colors.surfaceSubtle,
                borderColor: colors.glassBorderSubtle,
                opacity: monthIndex === MONTHS.length - 1 ? 0.4 : 1,
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Next month"
          >
            <Ionicons name="chevron-forward" size={16} color={colors.textPrimary} />
          </Pressable>
        </View>
      </View>

      {/* Weekday Labels */}
      <View style={styles.weekRow}>
        {WEEKDAYS.map((w) => (
          <Text key={w} style={[styles.weekLabel, { color: colors.textMuted }]}>
            {w}
          </Text>
        ))}
      </View>

      {/* Calendar Grid */}
      <View style={styles.grid}>
        {daysMatrix.map((item) => {
          const isSelected = item.day === selectedDay;
          const dotColor = statusColor(item.status);
          return (
            <Pressable
              key={item.day}
              onPress={() => {
                triggerHaptic('selection');
                setSelectedDay(item.day);
              }}
              style={[
                styles.dayCell,
                isSelected && {
                  backgroundColor: roleAccent.bg,
                  borderColor: roleAccent.color,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel={`${MONTHS[monthIndex]} ${item.day}, ${statusLabel(item.status)}`}
            >
              <Text
                style={[
                  styles.dayNum,
                  {
                    color: isSelected
                      ? roleAccent.color
                      : item.status === 'holiday'
                      ? colors.textMuted
                      : colors.textPrimary,
                    fontWeight: isSelected ? '800' : '600',
                  },
                ]}
              >
                {item.day}
              </Text>
              <View style={[styles.dot, { backgroundColor: dotColor }]} />
            </Pressable>
          );
        })}
      </View>

      {/* Legend */}
      <View style={[styles.legendRow, { borderTopColor: colors.glassBorderSubtle }]}>
        {[
          { label: 'Present', color: colors.emerald },
          { label: 'Absent', color: colors.danger },
          { label: 'Duty Leave', color: colors.amber },
          { label: 'Holiday', color: colors.textMuted },
        ].map((l) => (
          <View key={l.label} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: l.color }]} />
            <Text style={[styles.legendText, { color: colors.textSecondary }]}>{l.label}</Text>
          </View>
        ))}
      </View>

      {/* Selected Date Detail */}
      {selectedRecord && (
        <Animated.View
          style={[
            styles.detailBox,
            {
              backgroundColor: colors.surfaceSecondary,
              borderColor: colors.glassBorderSubtle,
              opacity: detailFade,
              transform: [{ translateY: reduceMotion ? 0 : detailSlide }],
            },
          ]}
        >
          <View style={styles.detailTop}>
            <Text style={[styles.detailDate, { color: colors.textPrimary }]}>
              {MONTHS[monthIndex].split(' ')[0]} {selectedRecord.day}, 2026
            </Text>
            <View
              style={[
                styles.detailBadge,
                { backgroundColor: `${statusColor(selectedRecord.status)}22` },
              ]}
            >
              <Text style={[styles.detailBadgeText, { color: statusColor(selectedRecord.status) }]}>
                {statusLabel(selectedRecord.status)}
              </Text>
            </View>
          </View>
          <Text style={[styles.detailNote, { color: colors.textSecondary }]}>
            {selectedRecord.note}
          </Text>
        </Animated.View>
      )}
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 11.5,
    marginTop: 2,
  },
  navBtns: {
    flexDirection: 'row',
    gap: 8,
  },
  navBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  weekLabel: {
    width: '14.28%',
    textAlign: 'center',
    fontSize: 10,
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'transparent',
    marginBottom: 4,
  },
  dayNum: {
    fontSize: 12.5,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    marginTop: 3,
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    marginTop: 8,
    borderTopWidth: 1,
    flexWrap: 'wrap',
    gap: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  legendDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  legendText: {
    fontSize: 10.5,
    fontWeight: '600',
  },
  detailBox: {
    marginTop: 12,
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
  },
  detailTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  detailDate: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  detailBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 9999,
  },
  detailBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  detailNote: {
    fontSize: 11.5,
  },
});
