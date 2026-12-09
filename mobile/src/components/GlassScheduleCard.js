import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from './GlassCard';
import { useTheme } from '../theme/ThemeContext';

/**
 * Glass schedule / timeline tile inspired by the reference's "Up Next" glass rows:
 * Left glowing icon container, time label, bold title, location/metadata, right chevron.
 */
export default function GlassScheduleCard({
  time,
  title,
  subtitle,
  tag,
  icon = 'calendar-outline',
  accentColor,
  isLive = false,
  onPress,
  style,
}) {
  const { isDark, colors } = useTheme();
  const iconTone = accentColor || (isLive ? colors.emerald : colors.accentBlue);
  const iconBg = isDark
    ? `${iconTone}26`
    : `${iconTone}18`;

  return (
    <GlassCard
      variant={isLive ? 'hero' : 'default'}
      borderRadius={20}
      padding={14}
      onPress={onPress}
      style={[styles.card, style]}
    >
      <View style={styles.row}>
        <View
          style={[
            styles.iconTile,
            {
              backgroundColor: iconBg,
              borderColor: `${iconTone}44`,
            },
          ]}
        >
          <Ionicons name={icon} size={19} color={iconTone} />
        </View>

        <View style={styles.center}>
          <View style={styles.topMeta}>
            {time ? (
              <Text
                style={[
                  styles.timeText,
                  { color: isLive ? colors.emerald : colors.textSecondary },
                ]}
              >
                {time}
              </Text>
            ) : null}
            {tag ? (
              <View
                style={[
                  styles.tagPill,
                  {
                    backgroundColor: isLive
                      ? colors.successBg
                      : isDark
                      ? 'rgba(212, 175, 55, 0.14)'
                      : colors.accentGoldBg,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.tagText,
                    {
                      color: isLive
                        ? colors.emerald
                        : isDark
                        ? colors.accentGoldText
                        : colors.accentGoldText,
                    },
                  ]}
                >
                  {tag}
                </Text>
              </View>
            ) : null}
          </View>

          <Text style={[styles.title, { color: colors.textPrimary }]} numberOfLines={1}>
            {title}
          </Text>

          {subtitle ? (
            <Text style={[styles.subtitle, { color: colors.textMuted }]} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>

        {onPress ? (
          <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
        ) : null}
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconTile: {
    width: 42,
    height: 42,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    flex: 1,
  },
  topMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  timeText: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  tagPill: {
    paddingHorizontal: 7,
    paddingVertical: 1.5,
    borderRadius: 9999,
  },
  tagText: {
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  title: {
    fontSize: 14.5,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: 11.5,
    marginTop: 1.5,
  },
});
